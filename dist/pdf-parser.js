/* =========================================================
   TalentFlow — Phase 2
   Client-side PDF parsing + keyword extraction
   Uses pdf.js (Web Worker) — everything runs in the browser.
   ========================================================= */

window.ResumeParser = (function () {
  "use strict";

  /* ---------------- pdf.js worker setup ---------------- */
  const PDFJS_VERSION = "3.11.174";
  const PDFJS_CDN = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VERSION}`;

  let workerReady = false;

  function ensureWorker() {
    if (!window.pdfjsLib) {
      throw new Error("pdf.js is not loaded — check your network connection.");
    }
    if (!workerReady) {
      // Cross-origin workerSrc is handled by pdf.js internally (CDN wrapper blob).
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = `${PDFJS_CDN}/pdf.worker.min.js`;
      workerReady = true;
    }
  }

  /* ---------------- 1. Text extraction ---------------- */

  /**
   * Extract raw text from a PDF File, page by page (worker stream).
   * @param {File} file
   * @param {(page:number, total:number) => void} [onProgress]
   * @returns {Promise<{text:string, pages:number}>}
   */
  async function extractText(file, onProgress) {
    ensureWorker();

    const buffer = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: buffer }).promise;

    const pages = pdf.numPages;
    const chunks = [];

    for (let pageNumber = 1; pageNumber <= pages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      chunks.push(content.items.map((item) => item.str).join(" "));
      if (onProgress) onProgress(pageNumber, pages);
    }

    return { text: chunks.join("\n"), pages };
  }

  /* ---------------- 2. Text cleaning pipeline ---------------- */

  const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g;

  // English stop words + light resume filler — strips formatting/filler noise.
  const STOP_WORDS = new Set([
    // articles / conjunctions / prepositions
    "a", "an", "the", "and", "or", "but", "if", "then", "than", "so", "as", "at", "by",
    "for", "from", "in", "into", "of", "on", "onto", "to", "with", "within", "without",
    "about", "over", "under", "again", "further", "once", "here", "there", "via", "per",
    "across", "along", "among", "around", "because", "before", "after", "between", "during",
    // pronouns / determiners
    "i", "me", "my", "we", "our", "you", "your", "he", "she", "it", "its", "they", "them",
    "their", "this", "that", "these", "those", "all", "any", "both", "each", "few", "more",
    "most", "other", "some", "such", "no", "nor", "not", "only", "own", "same", "who",
    "which", "what", "when", "where", "why", "how",
    // auxiliary / common verbs
    "am", "is", "are", "was", "were", "be", "been", "being", "do", "does", "did", "done",
    "doing", "has", "have", "had", "having", "can", "will", "would", "should", "could",
    "may", "might", "must", "also", "just", "very", "too", "now", "still", "etc",
    // resume filler
    "responsible", "responsibilities", "responsibility", "experience", "experienced",
    "skill", "skills", "skilled", "ability", "abilities", "strong", "excellent", "good",
    "various", "using", "use", "used", "uses", "knowledge", "proficient", "familiar",
    "familiarity", "including", "include", "includes", "involved", "involvement",
    "team", "teams", "project", "projects", "role", "roles", "member", "members",
    "company", "client", "clients", "year", "years", "month", "months",
    "candidate", "resume", "curriculum", "vitae", "contact", "email", "phone", "address"
  ]);

  /**
   * Clean raw PDF text: strip control chars, join hyphenated line breaks,
   * collapse whitespace, normalise newlines.
   * @param {string} raw
   * @returns {string}
   */
  function cleanText(raw) {
    return String(raw || "")
      .replace(/\r\n?/g, "\n")
      .replace(CONTROL_CHARS, " ")
      .replace(/\u00a0/g, " ")                 // non-breaking spaces
      .replace(/([A-Za-z])-\n([A-Za-z])/g, "$1$2") // "develop-\nment" -> "development"
      .replace(/[ \t]+/g, " ")
      .replace(/ *\n */g, "\n")
      .replace(/\n{2,}/g, "\n")
      .trim();
  }

  /**
   * Tokenize cleaned text into meaningful lowercase terms.
   * Keeps tech characters (+, #, .) so "c++", "c#", "node.js" survive.
   * @param {string} text
   * @returns {string[]}
   */
  function tokenize(text) {
    return cleanText(text)
      .toLowerCase()
      .replace(/[^a-z0-9+#.\s]/g, " ")
      .split(/\s+/)
      .map((token) => token.replace(/^\.+|\.+$/g, ""))
      .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
  }

  /**
   * Extract the most frequent keywords with their counts.
   * @param {string} text
   * @param {number} [limit]
   * @returns {{term:string, count:number}[]}
   */
  function extractKeywords(text, limit) {
    const max = limit || 40;
    const frequency = new Map();

    tokenize(text).forEach((token) => {
      frequency.set(token, (frequency.get(token) || 0) + 1);
    });

    return Array.from(frequency.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, max)
      .map(([term, count]) => ({ term, count }));
  }

  /**
   * Pull the first email address out of the resume text (best effort).
   * @param {string} text
   * @returns {string}
   */
  function extractEmail(text) {
    const match = String(text || "").match(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i);
    return match ? match[0].toLowerCase() : "";
  }

  /* ---------------- 3. Keyword matching ---------------- */

  const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  /**
   * Build a phrase-aware regex for a skill, tolerating separators
   * ("Machine Learning" also matches "machine-learning").
   * @param {string} skill
   * @returns {RegExp}
   */
  function skillPattern(skill) {
    const words = skill.trim().toLowerCase().split(/\s+/).map(escapeRegex);
    return new RegExp(
      "(?:^|[^a-z0-9+#])" + words.join("[\\s\\-_/]*") + "(?:$|[^a-z0-9+#])"
    );
  }

  /**
   * Match a resume's text against the target skill list.
   * @param {string} text
   * @param {string[]} skills
   * @returns {{matched:string[], missing:string[], total:number}}
   */
  function matchSkills(text, skills) {
    const haystack = " " + cleanText(text).toLowerCase().replace(/\s+/g, " ") + " ";
    const matched = [];
    const missing = [];

    (skills || []).forEach((skill) => {
      if (!skill || !skill.trim()) return;
      if (skillPattern(skill).test(haystack)) matched.push(skill);
      else missing.push(skill);
    });

    return { matched, missing, total: matched.length + missing.length };
  }

  /* ---------------- 4. One-shot convenience API ---------------- */

  /**
   * Extract, clean, tokenize and match a resume in a single call.
   * @param {File} file
   * @param {string[]} skills
   * @param {(page:number, total:number) => void} [onProgress]
   */
  async function parseResume(file, skills, onProgress) {
    const { text, pages } = await extractText(file, onProgress);
    const cleaned = cleanText(text);
    const match = matchSkills(cleaned, skills);

    return {
      text: cleaned,
      pages,
      email: extractEmail(cleaned),
      keywords: extractKeywords(cleaned),
      matched: match.matched,
      missing: match.missing,
      totalSkills: match.total
    };
  }

  return {
    extractText,
    cleanText,
    tokenize,
    extractKeywords,
    extractEmail,
    matchSkills,
    parseResume
  };
})();
