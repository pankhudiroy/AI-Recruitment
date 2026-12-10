/* =========================================================
   TalentFlow — AI Recruitment Dashboard
   Phase 1: Basic Setup & Frontend UI
   Phase 2: Client-side PDF parsing & keyword extraction
   ========================================================= */

(function () {
  "use strict";

  /* ---------------- State ---------------- */
  const state = {
    userName: "",     // uploader's name (optional override)
    userEmail: "",    // uploader's email (optional override)
    jobTitle: "",
    jobId: null,      // job opening this screening session belongs to (null = manual)
    skills: [],       // target skills
    queue: [],        // uploaded files
    candidates: [],   // pipeline records
    matchMode: "semantic"  // which engine the UI shows: "semantic" (BERT) | "keyword"
  };

  /* ---------------- DOM refs ---------------- */
  const el = {
    userName: document.getElementById("userName"),
    userEmail: document.getElementById("userEmail"),
    jobTitle: document.getElementById("jobTitle"),
    skillBox: document.getElementById("skillBox"),
    skillInput: document.getElementById("skillInput"),
    suggestedToggle: document.getElementById("suggestedToggle"),
    suggestedSkills: document.getElementById("suggestedSkills"),
    dropzone: document.getElementById("dropzone"),
    fileInput: document.getElementById("fileInput"),
    queueList: document.getElementById("queueList"),
    queueCount: document.getElementById("queueCount"),
    pipelineList: document.getElementById("pipelineList"),
    pipelineCount: document.getElementById("pipelineCount"),
    emptyState: document.getElementById("emptyState"),
    statTotal: document.getElementById("statTotal"),
    statShortlisted: document.getElementById("statShortlisted"),
    statPending: document.getElementById("statPending"),
    statRejected: document.getElementById("statRejected"),
    podiumCard: document.getElementById("podiumCard"),
    podium: document.getElementById("podium"),
    emailDialog: document.getElementById("emailDialog"),
    emailTo: document.getElementById("emailTo"),
    emailSubject: document.getElementById("emailSubject"),
    emailBody: document.getElementById("emailBody"),
    emailSend: document.getElementById("emailSend"),
    emailMailto: document.getElementById("emailMailto"),
    emailStatus: document.getElementById("emailStatus"),
    emailClose: document.getElementById("emailClose"),
    emailCancel: document.getElementById("emailCancel"),

    // Landing page
    navHome: document.getElementById("navHome"),
    viewHome: document.getElementById("viewHome"),
    heroOpenings: document.getElementById("heroOpenings"),
    heroHow: document.getElementById("heroHow"),
    ctaOpenings: document.getElementById("ctaOpenings"),

    // Job opening views
    navOpenings: document.getElementById("navOpenings"),
    viewOpenings: document.getElementById("viewOpenings"),
    domainFilter: document.getElementById("domainFilter"),
    viewJob: document.getElementById("viewJob"),
    viewDashboard: document.getElementById("viewDashboard"),
    jobsGrid: document.getElementById("jobsGrid"),
    jobDetail: document.getElementById("jobDetail"),
    jobBack: document.getElementById("jobBack"),
    dashBack: document.getElementById("dashBack"),
    dashJobLabel: document.getElementById("dashJobLabel"),

    // Job opening form (create / edit / delete)
    jobAdd: document.getElementById("jobAdd"),
    jobDialog: document.getElementById("jobDialog"),
    jobDialogTitle: document.getElementById("jobDialogTitle"),
    jobStatus: document.getElementById("jobStatus"),
    jobSave: document.getElementById("jobSave"),
    jobCancel: document.getElementById("jobCancel"),
    jobClose: document.getElementById("jobClose"),
    jfTitle: document.getElementById("jfTitle"),
    jfTeam: document.getElementById("jfTeam"),
    jfLocation: document.getElementById("jfLocation"),
    jfType: document.getElementById("jfType"),
    jfMode: document.getElementById("jfMode"),
    jfDomain: document.getElementById("jfDomain"),
    jfStipend: document.getElementById("jfStipend"),
    jfDuration: document.getElementById("jfDuration"),
    jfExperience: document.getElementById("jfExperience"),
    jfOpenings: document.getElementById("jfOpenings"),
    jfSummary: document.getElementById("jfSummary"),
    jfResponsibilities: document.getElementById("jfResponsibilities"),
    jfRequirements: document.getElementById("jfRequirements"),
    jfSkills: document.getElementById("jfSkills"),

    // Mock test (MCQ online assessment)
    mockDialog: document.getElementById("mockDialog"),
    mockTitle: document.getElementById("mockTitle"),
    mockMeta: document.getElementById("mockMeta"),
    mockProgressBar: document.getElementById("mockProgressBar"),
    mockBody: document.getElementById("mockBody"),
    mockStatus: document.getElementById("mockStatus"),
    mockPrev: document.getElementById("mockPrev"),
    mockNext: document.getElementById("mockNext"),
    mockSubmit: document.getElementById("mockSubmit"),
    mockReview: document.getElementById("mockReview"),
    mockBackToResult: document.getElementById("mockBackToResult"),
    mockRetake: document.getElementById("mockRetake"),
    mockClose: document.getElementById("mockClose"),

    // Semantic engine (BERT layer)
    engineCard: document.getElementById("engineCard"),
    engineModel: document.getElementById("engineModel"),
    engineKeywordAvg: document.getElementById("engineKeywordAvg"),
    engineSemanticAvg: document.getElementById("engineSemanticAvg"),
    engineRecovered: document.getElementById("engineRecovered"),
    matchSwitch: document.getElementById("matchSwitch"),
    semanticDialog: document.getElementById("semanticDialog"),
    semanticSummary: document.getElementById("semanticSummary"),
    semanticBody: document.getElementById("semanticBody"),
    semanticStatus: document.getElementById("semanticStatus"),
    semanticClose: document.getElementById("semanticClose"),
    semanticCloseBtn: document.getElementById("semanticCloseBtn")
  };

  // Where the email API lives.
  //  - Served by server.js (any port, e.g. 4000 or 5500) / Vercel / Netlify
  //    -> same origin (relative path via /api/send-email)
  //  - Opened straight from disk (file://) -> local server on :4000
  //  - Hosted elsewhere -> set window.TALENTFLOW_API in index.html
  const API_BASE =
    window.TALENTFLOW_API ||
    (location.protocol === "file:" ? "http://localhost:4000" : "");

  const SUGGESTED = [
    "Python",
    "JavaScript",
    "SQL",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "MERN",
    "Machine Learning",
    "Deep Learning",
    "TensorFlow",
    "PyTorch",
    "Scikit-learn",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
    "Data Analysis",
    "NLP",
    "Docker"
  ];

  /* ---------------- Utilities ---------------- */
  const escapeHtml = (str) =>
    String(str).replace(/[&<>"']/g, (c) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  const initials = (name) =>
    name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "?";

  // Turn "john_doe_resume.pdf" -> "John Doe"
  const nameFromFile = (filename) =>
    filename
      .replace(/\.pdf$/i, "")
      .replace(/[_-]+/g, " ")
      .replace(/\b(resume|cv|final|updated|copy|v\d+)\b/gi, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/\b\w/g, (c) => c.toUpperCase()) || "Unknown Candidate";

  /* ---------------- Uploader details ---------------- */
  el.userName.addEventListener("input", (e) => { state.userName = e.target.value; });
  el.userEmail.addEventListener("input", (e) => { state.userEmail = e.target.value; });

  /* ---------------- Job title ---------------- */
  el.jobTitle.addEventListener("input", (e) => { state.jobTitle = e.target.value; });

  /* ---------------- Skills chips ---------------- */
  function addSkill(raw) {
    const skill = raw.trim().replace(/,+$/, "");
    if (!skill) return;
    const exists = state.skills.some((s) => s.toLowerCase() === skill.toLowerCase());
    if (exists) { el.skillInput.value = ""; return; }
    state.skills.push(skill);
    el.skillInput.value = "";
    renderSkills();
    rematchAll();
  }

  function removeSkill(index) {
    state.skills.splice(index, 1);
    renderSkills();
    rematchAll();
  }

  function renderSkills() {
    // Remove existing chips, keep the input element
    el.skillBox.querySelectorAll(".chip").forEach((c) => c.remove());

    state.skills.forEach((skill, i) => {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.innerHTML = `${escapeHtml(skill)}<button type="button" aria-label="Remove ${escapeHtml(skill)}">&times;</button>`;
      chip.querySelector("button").addEventListener("click", () => removeSkill(i));
      el.skillBox.insertBefore(chip, el.skillInput);
    });
  }

  el.skillInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addSkill(el.skillInput.value);
    } else if (e.key === "Backspace" && el.skillInput.value === "" && state.skills.length) {
      removeSkill(state.skills.length - 1);
    }
  });

  el.skillInput.addEventListener("blur", () => {
    if (el.skillInput.value.trim()) addSkill(el.skillInput.value);
  });

  el.skillBox.addEventListener("click", () => el.skillInput.focus());
  el.skillInput.addEventListener("focus", () => el.skillBox.classList.add("focused"));
  el.skillInput.addEventListener("blur", () => el.skillBox.classList.remove("focused"));

  // Suggested skills
  function renderSuggested() {
    el.suggestedSkills.innerHTML = "";
    SUGGESTED.forEach((skill) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "+ " + skill;
      btn.addEventListener("click", () => addSkill(skill));
      el.suggestedSkills.appendChild(btn);
    });
  }

  // Quick-add panel starts collapsed to save space; the header toggles it.
  el.suggestedToggle.addEventListener("click", () => {
    const expanded = el.suggestedToggle.getAttribute("aria-expanded") === "true";
    el.suggestedToggle.setAttribute("aria-expanded", expanded ? "false" : "true");
    el.suggestedSkills.classList.toggle("hidden", expanded);
  });

  /* ---------------- Dropzone ---------------- */
  el.dropzone.addEventListener("click", () => el.fileInput.click());
  el.dropzone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); el.fileInput.click(); }
  });

  ["dragenter", "dragover"].forEach((evt) =>
    el.dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      el.dropzone.classList.add("dragover");
    })
  );

  ["dragleave", "drop"].forEach((evt) =>
    el.dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      el.dropzone.classList.remove("dragover");
    })
  );

  el.dropzone.addEventListener("drop", (e) => {
    if (e.dataTransfer && e.dataTransfer.files) handleFiles(e.dataTransfer.files);
  });

  el.fileInput.addEventListener("change", (e) => {
    handleFiles(e.target.files);
    e.target.value = "";
  });

  function handleFiles(fileList) {
    const files = Array.from(fileList);
    const pdfs = files.filter((f) => f.type === "application/pdf" || /\.pdf$/i.test(f.name));
    const rejected = files.length - pdfs.length;

    pdfs.forEach((file) => {
      state.queue.push(file);
      const candidate = addCandidateFromFile(file);
      parseResumeFor(candidate, file);   // Phase 2 — async, updates UI on completion
    });

    if (rejected > 0) {
      console.warn(`${rejected} non-PDF file(s) ignored.`);
    }

    renderQueue();
    renderPipeline();
  }

  function renderQueue() {
    el.queueList.innerHTML = "";
    el.queueCount.textContent = `${state.queue.length} file${state.queue.length === 1 ? "" : "s"}`;

    state.queue.forEach((file) => {
      const li = document.createElement("li");
      li.className = "queue-item";
      li.innerHTML = `
        <svg class="doc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
        </svg>
        <span class="q-name">${escapeHtml(file.name)}</span>
        <span class="q-size">${formatSize(file.size)}</span>
      `;
      el.queueList.appendChild(li);
    });
  }

  /* ---------------- Pipeline ---------------- */
  function addCandidateFromFile(file) {
    const candidate = {
      id: "c_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
      name: state.userName.trim() || nameFromFile(file.name),
      file: file.name,
      pages: null,
      text: "",
      keywords: [],
      email: "",
      matched: [],
      missing: [],
      totalSkills: 0,
      score: null,          // working score for the ACTIVE engine (see matchMode)
      keywordScore: null,   // plain exact-keyword score (baseline, always kept)
      keywordMatched: [],   // exact-keyword matches — the "generic" comparison
      keywordMissing: [],   // skills the keyword matcher did NOT find
      semantic: null,       // full BertEngine.analyze() result
      inferred: [],         // skills credited purely from context
      status: "pending",    // pending | shortlisted | rejected
      statusSource: "auto", // "auto" = score-driven, "manual" = recruiter override
      parse: { state: "queued", progress: 0, total: 0, error: null }
    };
    state.candidates.push(candidate);
    return candidate;
  }

  /* ---- Phase 2: parse a candidate's PDF and match skills ---- */
  async function parseResumeFor(candidate, file) {
    candidate.parse = { state: "parsing", progress: 0, total: 0, error: null };
    renderPipeline();

    try {
      const result = await window.ResumeParser.parseResume(
        file,
        state.skills,
        (page, total) => {
          candidate.parse.progress = page;
          candidate.parse.total = total;
          renderPipeline();
        }
      );

      candidate.text = result.text;
      candidate.pages = result.pages;
      candidate.keywords = result.keywords;
      candidate.email = state.userEmail.trim() || result.email;
      // Keyword pass (exact strings) — kept so the UI can show the difference.
      candidate.matched = result.matched;
      candidate.missing = result.missing;
      candidate.totalSkills = result.totalSkills;
      candidate.parse.state = "done";
      runSemantic(candidate);  // BERT layer — context-aware re-scoring
      applyScore(candidate);   // Phase 3 — score + threshold decision
    } catch (err) {
      candidate.parse.state = "error";
      candidate.parse.error = (err && err.message) || "Could not read this PDF.";
    }

    renderPipeline();
    saveSession();   // persist the freshly parsed resume for this job opening
  }

  /* ---- Semantic layer (BERT): context-aware skill matching ---- */

  // Run the semantic engine over a parsed candidate. BOTH verdicts are
  // stored: the plain keyword match (baseline) and the BERT semantic
  // match — the switch below lets the recruiter flip between them.
  function runSemantic(candidate) {
    const engine = window.BertEngine;
    if (!engine || candidate.parse.state !== "done") {
      candidate.semantic = null;
      candidate.inferred = [];
      candidate.keywordMatched = candidate.matched.slice();
      candidate.keywordMissing = candidate.missing.slice();
      candidate.keywordScore = candidate.totalSkills
        ? Math.round((candidate.matched.length / candidate.totalSkills) * 100)
        : null;
      return;
    }

    const analysis = engine.analyze(candidate.text, state.skills);
    candidate.semantic = analysis;
    candidate.inferred = analysis.semantic.recovered;
    candidate.keywordScore = analysis.keyword.score;

    // Baseline — the generic exact-keyword result, kept untouched.
    candidate.keywordMatched = analysis.keyword.matched;
    candidate.keywordMissing = analysis.keyword.missing;

    // BERT verdict — context-aware matching.
    candidate.matched = analysis.semantic.matched;
    candidate.missing = analysis.semantic.missing;
    candidate.totalSkills = analysis.total;
  }

  // Which engine's verdict the UI currently renders.
  function activeMatch(candidate) {
    if (state.matchMode === "keyword") {
      return {
        matched: Array.isArray(candidate.keywordMatched) ? candidate.keywordMatched : (candidate.matched || []),
        missing: Array.isArray(candidate.keywordMissing) ? candidate.keywordMissing : (candidate.missing || []),
        score: typeof candidate.keywordScore === "number" ? candidate.keywordScore : candidate.score
      };
    }
    return {
      matched: candidate.matched || [],
      missing: candidate.missing || [],
      score: candidate.semantic ? candidate.semantic.semantic.score : candidate.score
    };
  }

  /* ---- Phase 3: scoring + threshold decision ---- */
  const SHORTLIST_THRESHOLD = 50; // %

  // (Matched Skills / Target Skills) * 100 — using whichever engine the
  // recruiter has selected (BERT semantic, or plain keyword matching).
  function computeScore(candidate) {
    if (candidate.parse.state !== "done" || !candidate.totalSkills) return null;
    if (state.matchMode === "keyword") {
      if (typeof candidate.keywordScore === "number") return candidate.keywordScore;
      return Math.round((candidate.matched.length / candidate.totalSkills) * 100);
    }
    if (candidate.semantic) return candidate.semantic.semantic.score;
    return Math.round((candidate.matched.length / candidate.totalSkills) * 100);
  }

  // Apply the score, then auto-decide status unless a recruiter overrode it.
  function applyScore(candidate) {
    candidate.score = computeScore(candidate);

    if (candidate.statusSource !== "auto") return;

    if (candidate.score === null) {
      candidate.status = "pending";            // no target skills defined yet
      return;
    }

    candidate.status = candidate.score >= SHORTLIST_THRESHOLD ? "shortlisted" : "rejected";
  }

  // Re-run matching + scoring for every parsed candidate (target skills changed).
  function rematchAll() {
    state.candidates.forEach((c) => {
      if (c.parse.state !== "done") return;
      const match = window.ResumeParser.matchSkills(c.text, state.skills);
      c.matched = match.matched;
      c.missing = match.missing;
      c.totalSkills = match.total;
      runSemantic(c);          // re-score semantically against the new skill set
      applyScore(c);
    });
    renderPipeline();
    saveSession();             // keep the stored copies in step with the new skills
  }

  /* ---------------- Session persistence ----------------
     Uploaded + parsed resumes belong to the job opening they were
     screened for and are kept in localStorage, so a refresh doesn't
     wipe the pipeline. Each opening gets its own bucket; manual (no
     job) uploads share a single "manual" bucket. */

  const SESSIONS_KEY = "talentflow.sessions.v1";

  // Which bucket the current screening session belongs to.
  function sessionKey() {
    return state.jobId ? "job:" + state.jobId : "manual";
  }

  function readSessions() {
    try {
      const raw = JSON.parse(localStorage.getItem(SESSIONS_KEY) || "null");
      return raw && typeof raw === "object" ? raw : {};
    } catch (_) { return {}; }
  }

  function readSession(key) {
    const session = readSessions()[key];
    return session && typeof session === "object" ? session : null;
  }

  function writeSession(key, data) {
    const all = readSessions();
    if (data) all[key] = data; else delete all[key];
    try {
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(all));
    } catch (_) {
      // Quota exceeded (resume text is bulky) — retry once without the raw text.
      try {
        const slim = readSessions();
        if (slim[key] && Array.isArray(slim[key].candidates)) {
          slim[key].candidates = slim[key].candidates.map((c) => ({ ...c, text: "" }));
        }
        localStorage.setItem(SESSIONS_KEY, JSON.stringify(slim));
      } catch (_) { /* private mode / still too big — give up silently */ }
    }
  }

  // Snapshot the current pipeline under this session's key.
  function saveSession() {
    writeSession(sessionKey(), {
      jobTitle: state.jobTitle,
      skills: state.skills.slice(),
      matchMode: state.matchMode,
      candidates: state.candidates
    });
  }

  // Remove one resume from the pipeline and from the stored session.
  function removeCandidate(id) {
    const idx = state.candidates.findIndex((c) => c.id === id);
    if (idx === -1) return;

    const [removed] = state.candidates.splice(idx, 1);
    if (removed && removed.file) {
      state.queue = state.queue.filter((f) => f.name !== removed.file);
    }

    saveSession();
    renderQueue();
    renderPipeline();
  }

  const STATUS_LABEL = { pending: "Pending Review", shortlisted: "Shortlisted", rejected: "Rejected" };

  /* ---- Row fragments ---- */

  // Look up the BERT layer's verdict for one skill on one candidate.
  function perSkillHit(candidate, skill) {
    if (!candidate.semantic) return null;
    const key = String(skill).toLowerCase();
    return candidate.semantic.perSkill.find((s) => s.skill.toLowerCase() === key) || null;
  }

  function skillRow(candidate) {
    const p = candidate.parse;

    if (p.state === "queued") {
      return `<div class="parsing"><span class="spinner"></span>Queued for parsing…</div>`;
    }
    if (p.state === "parsing") {
      const progress = p.total ? ` ${p.progress}/${p.total} pages` : "";
      return `<div class="parsing"><span class="spinner"></span>Reading PDF${progress}…</div>`;
    }
    if (p.state === "error") {
      return `<div class="card-error">${escapeHtml(p.error)}</div>`;
    }

    const active = activeMatch(candidate);
    const usingSemantic = state.matchMode === "semantic";

    // In BERT mode, skills credited from context are flagged separately
    // from exact-keyword hits, with their confidence. In keyword mode
    // every match is by definition an exact keyword.
    const chips = active.matched.map((s) => {
      if (!usingSemantic) {
        return `<span class="mini-chip" title="Matched skill — exact keyword found">${escapeHtml(s)}</span>`;
      }
      const hit = perSkillHit(candidate, s);
      const inferred = hit && (hit.source === "inferred" || hit.source === "vector");
      if (!inferred) {
        return `<span class="mini-chip" title="Matched skill — exact keyword found">${escapeHtml(s)}</span>`;
      }
      const pct = Math.round(hit.confidence * 100);
      return `<span class="mini-chip semantic" title="Credited by the BERT layer from context · ${escapeHtml(hit.reason || "")}">` +
        `${escapeHtml(s)}<b class="chip-conf">${pct}%</b></span>`;
    });

    // Rejected candidates also surface the skills they're missing, in red.
    if (candidate.status === "rejected" && active.missing.length) {
      chips.push(`<span class="mini-label">Missing:</span>`);
      active.missing.forEach((s) => {
        chips.push(`<span class="mini-chip missing" title="Missing skill — not found by the active engine">${escapeHtml(s)}</span>`);
      });
    }

    if (!chips.length) {
      return `<div class="skill-match"><span class="muted">No target skills matched</span></div>`;
    }

    return `<div class="skill-match">${chips.join("")}</div>`;
  }

  function matchSummary(candidate) {
    const p = candidate.parse;
    if (p.state === "error") return "Parse failed";
    if (p.state !== "done") return "Parsing…";
    if (!state.skills.length) return "No target skills";

    // Show BOTH engines' counts so the comparison is always on screen.
    const total = candidate.totalSkills;
    const kw = Array.isArray(candidate.keywordMatched)
      ? candidate.keywordMatched.length
      : candidate.matched.length;
    if (!candidate.semantic) return `${kw} / ${total} skills`;
    const sem = candidate.matched.length;
    const lift = sem - kw;
    return `Keyword ${kw}/${total} · BERT ${sem}/${total}${lift > 0 ? ` (+${lift})` : ""}`;
  }

  function scoreBar(candidate) {
    if (candidate.score === null) return "";
    const cls = candidate.score >= SHORTLIST_THRESHOLD ? "pass" : "fail";

    // The bar shows the ACTIVE engine's score; the badge spells out which.
    let delta = "";
    if (state.matchMode === "keyword") {
      delta = `<span class="score-delta flat" title="Exact-keyword matching — the generic baseline">keyword only</span>`;
    } else if (typeof candidate.keywordScore === "number") {
      const lift = candidate.score - candidate.keywordScore;
      delta = lift > 0
        ? `<span class="score-delta up" title="Keyword-only ${candidate.keywordScore}% → BERT semantic ${candidate.score}%">+${lift}% via BERT</span>`
        : `<span class="score-delta flat" title="Keyword-only and BERT agree at ${candidate.score}%">BERT ${candidate.score}%</span>`;
    }

    return `
      <div class="score-line">
        <div class="score-bar ${cls}"
             title="Match score ${candidate.score}% · auto-shortlist at ${SHORTLIST_THRESHOLD}%">
          <span class="score-bar-fill" style="width:${candidate.score}%"></span>
          <span class="score-bar-tick" style="left:${SHORTLIST_THRESHOLD}%"></span>
        </div>
        ${delta}
      </div>`;
  }

  function scoreBadge(candidate) {
    if (candidate.score === null) {
      return `<span class="score-badge empty" title="Awaiting parsed text">—</span>`;
    }
    const cls = candidate.score >= SHORTLIST_THRESHOLD ? "pass" : "fail";
    return `<span class="score-badge ${cls}">${candidate.score}%</span>`;
  }

  function statusHint(candidate) {
    if (candidate.statusSource === "manual") return "Manually set by recruiter";
    if (candidate.score === null) return "Awaiting score";
    const engine = state.matchMode === "keyword" ? "keyword matching" : "BERT semantic";
    return `Auto-assigned (${engine}): ${candidate.score}% vs ${SHORTLIST_THRESHOLD}% threshold`;
  }

  function renderPipeline() {
    const list = state.candidates;
    el.pipelineCount.textContent = `${list.length} candidate${list.length === 1 ? "" : "s"}`;
    el.pipelineList.innerHTML = "";

    // Reflect the selected matching engine on the switch.
    if (el.matchSwitch) {
      el.matchSwitch.querySelectorAll(".match-btn").forEach((btn) => {
        const on = btn.dataset.mode === state.matchMode;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", String(on));
      });
    }

    el.emptyState.classList.toggle("hidden", list.length > 0);

    list.forEach((c) => {
      const keywordHint = c.keywords.length
        ? `Top keywords: ${c.keywords.slice(0, 8).map((k) => k.term).join(", ")}`
        : "";

      // Phase 4 — one-click email draft (address can be typed in if none was found).
      const emailTitle = c.email
        ? `Draft email to ${c.email}`
        : "Draft email — enter an address";

      const li = document.createElement("li");
      li.className = "candidate";
      li.innerHTML = `
        <span class="avatar">${escapeHtml(initials(c.name))}</span>
        <div class="candidate-info">
          <div class="candidate-name">${escapeHtml(c.name)}</div>
          <div class="candidate-file" title="${escapeHtml(keywordHint)}">${escapeHtml(c.file)}${
            c.pages ? ` · ${c.pages} page${c.pages === 1 ? "" : "s"}` : ""
          }</div>
          ${skillRow(c)}
          ${scoreBar(c)}
        </div>
        <div class="candidate-meta">
          <span class="match-summary">${escapeHtml(matchSummary(c))}</span>
          <div class="meta-row">
            ${scoreBadge(c)}
            <span class="status-pill ${c.status}" title="${escapeHtml(statusHint(c))}">${STATUS_LABEL[c.status]}</span>
          </div>
        </div>
        <button type="button" class="icon-btn" data-semantic="${escapeHtml(c.id)}"
                title="Semantic (BERT) analysis" aria-label="Open semantic analysis"
                ${c.semantic ? "" : "disabled"}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
               stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 4a4 4 0 0 0-4 4 3 3 0 0 0-1 5.8V16a3 3 0 0 0 5 2.2" />
            <path d="M12 4a4 4 0 0 1 4 4 3 3 0 0 1 1 5.8V16a3 3 0 0 1-5 2.2" />
            <path d="M12 4v16" />
          </svg>
        </button>
        <button type="button" class="icon-btn" data-email="${escapeHtml(c.id)}"
                title="${escapeHtml(emailTitle)}" aria-label="Draft email">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
               stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M22 6l-10 7L2 6" />
          </svg>
        </button>
        <button type="button" class="icon-btn danger" data-remove="${escapeHtml(c.id)}"
                title="Remove this resume" aria-label="Remove resume">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
               stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 6h18" />
            <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
          </svg>
        </button>
      `;
      el.pipelineList.appendChild(li);
    });

    renderEngineStats();
    renderStats();
    renderPodium();
  }

  /* ---- Semantic engine (BERT) status card ---- */
  function renderEngineStats() {
    if (!el.engineCard) return;
    const engine = window.BertEngine;
    if (el.engineModel) {
      el.engineModel.textContent = engine ? engine.MODEL_LABEL : "engine unavailable";
    }

    const scored = state.candidates.filter((c) => c.parse.state === "done" && c.score !== null);
    if (!scored.length) {
      if (el.engineKeywordAvg) el.engineKeywordAvg.textContent = "—";
      if (el.engineSemanticAvg) el.engineSemanticAvg.textContent = "—";
      if (el.engineRecovered) el.engineRecovered.textContent = "0";
      return;
    }

    const avg = (pick) => Math.round(scored.reduce((n, c) => n + (pick(c) || 0), 0) / scored.length);
    const recovered = scored.reduce((n, c) => n + ((c.inferred && c.inferred.length) || 0), 0);

    // Mode-independent: always the keyword baseline vs the BERT verdict,
    // regardless of which engine the pipeline switch is currently showing.
    if (el.engineKeywordAvg) el.engineKeywordAvg.textContent = `${avg((c) => c.keywordScore)}%`;
    if (el.engineSemanticAvg) {
      el.engineSemanticAvg.textContent = `${avg((c) => (c.semantic ? c.semantic.semantic.score : c.score))}%`;
    }
    if (el.engineRecovered) el.engineRecovered.textContent = String(recovered);
  }

  /* ---- Phase 4: Top Candidates podium ---- */
  function renderPodium() {
    const ranked = state.candidates
      .filter((c) => c.score !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    if (!ranked.length) {
      el.podiumCard.classList.add("hidden");
      el.podium.innerHTML = "";
      return;
    }

    el.podiumCard.classList.remove("hidden");
    el.podium.innerHTML = ranked
      .map(
        (c, i) => `
        <div class="podium-slot rank-${i + 1}">
          <span class="medal">${i + 1}</span>
          <span class="podium-name">${escapeHtml(c.name)}</span>
          <span class="podium-score">${c.score}%</span>
          <span class="podium-meta">${activeMatch(c).matched.length} / ${c.totalSkills} skills</span>
        </div>`
      )
      .join("");
  }

  /* ---- Phase 4: email draft modal ---- */
  let emailCandidate = null;   // candidate currently open in the dialog

  function setEmailStatus(text, kind) {
    el.emailStatus.textContent = text || "";
    el.emailStatus.className = "modal-status" + (kind ? " " + kind : "");
  }

  function openEmailDraft(candidate) {
    emailCandidate = candidate;
    const score = candidate.score === null ? 0 : candidate.score;
    const role = state.jobTitle.trim();

    el.emailTo.value = candidate.email || "";
    el.emailSubject.value = `Your application${role ? ` for ${role}` : ""} — TalentFlow`;
    el.emailBody.value =
      `Hi ${candidate.name},\n\n` +
      `Thank you for applying${role ? ` for the ${role} role` : ""}. ` +
      `Based on your ${score}% match score with our required skills, ` +
      `we would love to move your application forward.\n\n` +
      `Would you be available for a short introductory call this week?\n\n` +
      `Best regards,\nTalentFlow Hiring Team`;

    setEmailStatus("");

    if (typeof el.emailDialog.showModal === "function") {
      el.emailDialog.showModal();
    } else {
      el.emailDialog.setAttribute("open", "");
    }

    // No address detected in the resume — put the cursor straight in the field.
    if (!candidate.email) el.emailTo.focus();
  }

  // Remember the recipient on the candidate so it pre-fills next time.
  function rememberRecipient(to) {
    if (emailCandidate && emailCandidate.email !== to) {
      emailCandidate.email = to;
      saveSession();
      renderPipeline();
    }
  }

  // Send straight from the server (SMTP) so the message lands in the inbox.
  async function sendEmailDirect() {
    const to = el.emailTo.value.trim();

    if (!to) {
      el.emailTo.focus();
      return;
    }

    el.emailSend.disabled = true;
    setEmailStatus("Sending…", "busy");

    try {
      const res = await fetch(`${API_BASE}/api/send-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to,
          subject: el.emailSubject.value,
          body: el.emailBody.value,
          fromName: state.userName.trim() || state.jobTitle.trim()
        })
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || `Server responded ${res.status}`);

      rememberRecipient(to);
      setEmailStatus(`Email sent to ${to}`, "ok");
      setTimeout(() => el.emailDialog.close(), 1000);
    } catch (err) {
      setEmailStatus(`Could not send: ${err.message}`, "err");
    } finally {
      el.emailSend.disabled = false;
    }
  }

  // Fallback: open the recruiter's system mail client with the drafted message.
  function openMailClient() {
    const to = el.emailTo.value.trim();

    if (!to) {
      el.emailTo.focus();   // can't send without a recipient
      return;
    }

    const url =
      `mailto:${to}` +
      `?subject=${encodeURIComponent(el.emailSubject.value)}` +
      `&body=${encodeURIComponent(el.emailBody.value)}`;

    rememberRecipient(to);

    // Hand off to the mail client via a real, user-initiated link click.
    const link = document.createElement("a");
    link.href = url;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();

    el.emailDialog.close();
  }

  el.pipelineList.addEventListener("click", (e) => {
    const emailBtn = e.target.closest(".icon-btn[data-email]");
    if (emailBtn && !emailBtn.disabled) {
      const candidate = state.candidates.find((c) => c.id === emailBtn.dataset.email);
      if (candidate) openEmailDraft(candidate);
      return;
    }
    const semBtn = e.target.closest(".icon-btn[data-semantic]");
    if (semBtn && !semBtn.disabled) {
      const candidate = state.candidates.find((c) => c.id === semBtn.dataset.semantic);
      if (candidate) openSemanticAnalysis(candidate);
      return;
    }
    const removeBtn = e.target.closest(".icon-btn[data-remove]");
    if (removeBtn && !removeBtn.disabled) {
      removeCandidate(removeBtn.dataset.remove);
    }
  });

  /* ---- Semantic (BERT) analysis dialog ---- */
  const SOURCE_LABEL = {
    keyword: "Exact keyword",
    inferred: "Inferred from context",
    vector: "Vector similarity",
    none: "Not found"
  };

  function confidenceBar(pct) {
    return `<div class="conf-bar"><span class="conf-fill" style="width:${pct}%"></span></div>`;
  }

  function openSemanticAnalysis(candidate) {
    if (!el.semanticDialog || !candidate.semantic) return;
    const a = candidate.semantic;

    el.semanticSummary.innerHTML = `
      <div class="sem-head">
        <span class="sem-model">${escapeHtml(a.label)}</span>
        <span class="sem-tag">${escapeHtml(a.model)} · ${a.dim}-dim vectors</span>
      </div>
      <div class="sem-compare">
        <div class="sem-col">
          <span class="sem-col-label">Keyword-only</span>
          <strong class="sem-col-value">${a.keyword.score}%</strong>
          <span class="sem-col-sub">${a.keyword.matched.length} / ${a.total} matched</span>
        </div>
        <span class="sem-arrow" aria-hidden="true">&rarr;</span>
        <div class="sem-col accent">
          <span class="sem-col-label">BERT semantic</span>
          <strong class="sem-col-value">${a.semantic.score}%</strong>
          <span class="sem-col-sub">${a.semantic.matched.length} / ${a.total} matched</span>
        </div>
        <div class="sem-lift${a.lift > 0 ? " up" : ""}">
          <span class="sem-lift-value">${a.lift > 0 ? "+" : ""}${a.lift}%</span>
          <span class="sem-lift-label">${a.semantic.recovered.length} recovered</span>
        </div>
      </div>
      <p class="sem-note">
        ${a.tokensAnalysed} tokens analysed · average confidence
        ${Math.round(a.confidenceAvg * 100)}% · ${a.semantic.recovered.length} skill(s)
        credited from context rather than exact keywords.
      </p>`;

    el.semanticBody.innerHTML = a.perSkill
      .map((s) => {
        const cls = s.matched ? (s.source === "keyword" ? "hit" : "sem") : "miss";
        const pct = Math.round(s.confidence * 100);
        const badge = `<span class="src-badge ${s.matched ? s.source : "none"}">${SOURCE_LABEL[s.source] || s.source}</span>`;
        const conf = s.matched ? confidenceBar(pct) : "";
        const reason = s.matched && s.reason ? `<p class="sem-reason">${escapeHtml(s.reason)}</p>` : "";
        const evidence = s.evidence
          ? `<p class="sem-evidence">&ldquo;…${escapeHtml(s.evidence)}…&rdquo;</p>`
          : "";
        return `
          <div class="sem-row ${cls}">
            <div class="sem-row-head">
              <span class="sem-row-skill">${escapeHtml(s.skill)}</span>
              ${badge}
            </div>
            ${conf}
            ${reason}
            ${evidence}
          </div>`;
      })
      .join("");

    if (el.semanticStatus) el.semanticStatus.textContent = "";
    if (!el.semanticDialog.open) el.semanticDialog.showModal();
  }

  if (el.semanticClose) el.semanticClose.addEventListener("click", () => el.semanticDialog.close());
  if (el.semanticCloseBtn) el.semanticCloseBtn.addEventListener("click", () => el.semanticDialog.close());

  /* ---- Matching-engine switch: keyword baseline vs BERT semantic ---- */
  function setMatchMode(mode) {
    if (mode !== "keyword" && mode !== "semantic") return;
    if (state.matchMode === mode) return;
    state.matchMode = mode;

    // Re-decide each candidate's score + status under the new engine.
    state.candidates.forEach((c) => {
      if (c.parse.state === "done") applyScore(c);
    });
    renderPipeline();
    saveSession();   // remember the chosen engine for this opening
  }

  if (el.matchSwitch) {
    el.matchSwitch.addEventListener("click", (e) => {
      const btn = e.target.closest(".match-btn[data-mode]");
      if (btn) setMatchMode(btn.dataset.mode);
    });
  }

  el.emailClose.addEventListener("click", () => el.emailDialog.close());
  el.emailCancel.addEventListener("click", () => el.emailDialog.close());
  el.emailSend.addEventListener("click", sendEmailDirect);
  el.emailMailto.addEventListener("click", openMailClient);

  function renderStats() {
    const counts = { pending: 0, shortlisted: 0, rejected: 0 };
    state.candidates.forEach((c) => { counts[c.status] = (counts[c.status] || 0) + 1; });

    el.statTotal.textContent = state.candidates.length;
    el.statShortlisted.textContent = counts.shortlisted;
    el.statPending.textContent = counts.pending;
    el.statRejected.textContent = counts.rejected;
  }

  /* =========================================================
     Job openings: browse → job description → apply (pre-filled)
     + full CRUD (create / edit / delete) persisted to localStorage
     + domain filter (Tech / Sales & Marketing / Editing / …)
     ========================================================= */
  const JOBS_KEY = "talentflow.jobs.v1";
  const REMOVED_KEY = "talentflow.jobs.removed.v1";

  // The filter chips come straight from jobs.js, so adding a domain
  // there is all it takes to add a chip.
  const DOMAINS = Array.isArray(window.JOB_DOMAINS) ? window.JOB_DOMAINS : [];
  const domainLabel = (id) => {
    const match = DOMAINS.find((d) => d.id === id);
    return match ? match.label : "Other";
  };

  // Roles saved before domains existed, or created by hand, need one.
  function withDomain(job) {
    if (job.domain) return job;
    const seeded = (window.JOB_OPENINGS || []).find((j) => j.id === job.id);
    return { ...job, domain: (seeded && seeded.domain) || "other" };
  }

  // Seed role ids the recruiter deleted — without this the merge below
  // would keep resurrecting them on every reload.
  let removedSeedIds = [];
  try {
    const raw = JSON.parse(localStorage.getItem(REMOVED_KEY) || "[]");
    if (Array.isArray(raw)) removedSeedIds = raw;
  } catch (_) { /* unreadable storage — treat as no deletions */ }

  // Seed from jobs.js, then let anything the recruiter saved win, then
  // pick up any opening that's new in jobs.js.
  function loadJobs() {
    const seed = (Array.isArray(window.JOB_OPENINGS) ? window.JOB_OPENINGS : []).map((j) => ({ ...j }));

    let saved = [];
    try {
      const raw = JSON.parse(localStorage.getItem(JOBS_KEY) || "null");
      if (Array.isArray(raw)) saved = raw.map(withDomain);
    } catch (_) {
      /* unreadable storage — fall back to the seed */
    }

    if (!saved.length) return seed.filter((j) => !removedSeedIds.includes(j.id));

    const savedById = new Map(saved.map((j) => [j.id, j]));
    const merged = [];
    seed.forEach((j) => {
      if (savedById.has(j.id)) {
        merged.push(savedById.get(j.id));   // the recruiter's edit wins
        savedById.delete(j.id);
      } else if (!removedSeedIds.includes(j.id)) {
        merged.push(j);                     // a role that's new in jobs.js
      }
    });
    savedById.forEach((j) => merged.push(j));  // roles the recruiter created
    return merged;
  }

  let jobs = loadJobs();
  let jobsById = new Map(jobs.map((j) => [j.id, j]));
  let editingId = null;     // id being edited in the form, null when creating
  let currentJobId = null;  // job whose description is on screen
  let activeDomain = "all"; // current filter chip

  function persistJobs() {
    try { localStorage.setItem(JOBS_KEY, JSON.stringify(jobs)); } catch (_) { /* quota / private mode */ }
    jobsById = new Map(jobs.map((j) => [j.id, j]));
  }

  const slug = (title) =>
    title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "role";

  function uniqueId(title, ignoreId) {
    const base = slug(title);
    let id = base;
    let n = 2;
    while (jobs.some((j) => j.id === id && j.id !== ignoreId)) id = `${base}-${n++}`;
    return id;
  }

  const views = {
    home: el.viewHome,
    openings: el.viewOpenings,
    job: el.viewJob,
    dashboard: el.viewDashboard
  };

  function showView(name) {
    Object.keys(views).forEach((key) => views[key].classList.toggle("hidden", key !== name));
    window.scrollTo(0, 0);
  }

  const fact = (label, value) =>
    `<div class="fact"><span class="fact-label">${escapeHtml(label)}</span>` +
    `<span class="fact-value">${escapeHtml(value)}</span></div>`;

  const openingsText = (n) => `${n} opening${n === 1 ? "" : "s"}`;

  const jobChips = (skills, limit) => {
    const shown = limit ? skills.slice(0, limit) : skills;
    const rest = skills.length - shown.length;
    return (
      shown.map((s) => `<span class="job-chip">${escapeHtml(s)}</span>`).join("") +
      (rest > 0 ? `<span class="job-chip more">+${rest} more</span>` : "")
    );
  };

  const EDIT_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" />
    </svg>`;

  const TRASH_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 6h18" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    </svg>`;

  // Chips for every domain in jobs.js — including ones with no openings,
  // which then show the "no job openings yet" state when picked.
  function renderDomainFilter() {
    const chips = [{ id: "all", label: "All roles" }, ...DOMAINS];
    el.domainFilter.innerHTML = chips
      .map((d) => {
        const count = d.id === "all" ? jobs.length : jobs.filter((j) => j.domain === d.id).length;
        const on = d.id === activeDomain;
        return `<button type="button" class="domain-chip${on ? " active" : ""}"
                  data-domain="${escapeHtml(d.id)}" aria-pressed="${on}">
                  ${escapeHtml(d.label)}<span class="domain-count">${count}</span>
                </button>`;
      })
      .join("");
  }

  el.domainFilter.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-domain]");
    if (!chip) return;
    activeDomain = chip.dataset.domain;
    // Toggle in place so the chip keeps focus for keyboard users.
    el.domainFilter.querySelectorAll("[data-domain]").forEach((c) => {
      const on = c.dataset.domain === activeDomain;
      c.classList.toggle("active", on);
      c.setAttribute("aria-pressed", String(on));
    });
    renderOpenings();
  });

  function renderOpenings() {
    renderDomainFilter();
    el.jobsGrid.innerHTML = "";

    const visible = activeDomain === "all" ? jobs : jobs.filter((j) => j.domain === activeDomain);

    if (!visible.length) {
      const empty = document.createElement("p");
      empty.className = "jobs-empty";
      empty.textContent = jobs.length
        ? `No job openings yet in ${domainLabel(activeDomain)} — try another domain.`
        : "No openings yet — use “Add opening” to create your first role.";
      el.jobsGrid.appendChild(empty);
      return;
    }

    visible.forEach((job) => {
      const card = document.createElement("div");
      card.className = "job-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `View job description for ${job.title}`);
      card.innerHTML = `
        <div class="job-card-top">
          <div class="job-card-tags">
            <span class="pill pill-primary">${escapeHtml(job.type)}</span>
            <span class="pill">${escapeHtml(domainLabel(job.domain))}</span>
          </div>
          <div class="job-card-tools">
            <span class="job-card-posted">${escapeHtml(job.posted)}</span>
            <button type="button" class="icon-btn sm" data-edit="${escapeHtml(job.id)}"
                    title="Edit opening" aria-label="Edit ${escapeHtml(job.title)}">${EDIT_ICON}</button>
            <button type="button" class="icon-btn sm danger" data-delete="${escapeHtml(job.id)}"
                    title="Delete opening" aria-label="Delete ${escapeHtml(job.title)}">${TRASH_ICON}</button>
          </div>
        </div>
        <h3 class="job-card-title">${escapeHtml(job.title)}</h3>
        <p class="job-card-sub">${escapeHtml(job.team)} · ${openingsText(job.openings)}</p>
        <p class="job-card-summary">${escapeHtml(job.summary)}</p>
        <div class="job-card-skills">${jobChips(job.skills, 4)}</div>
        <div class="job-card-foot">
          <span>${escapeHtml(job.location)}</span>
          <span class="job-card-pay">${escapeHtml(job.stipend)}</span>
        </div>
        <div class="job-card-actions">
          <button type="button" class="btn-primary" data-apply="${escapeHtml(job.id)}"
                  aria-label="Apply now for ${escapeHtml(job.title)}">Apply Now</button>
          <button type="button" class="btn-ghost" data-mock="${escapeHtml(job.id)}"
                  aria-label="Take the mock test for ${escapeHtml(job.title)}">Mock test</button>
        </div>
        <span class="job-card-cta">View job description &rarr;</span>
      `;

      // Edit / delete / apply / mock sit inside the card, so handle them
      // first and stop the click from also opening the description.
      card.addEventListener("click", (e) => {
        const edit = e.target.closest("[data-edit]");
        if (edit) { openJobForm(jobsById.get(edit.dataset.edit) || null); return; }

        const del = e.target.closest("[data-delete]");
        if (del) { deleteJob(del.dataset.delete); return; }

        // Skip straight to screening — no need to open the JD first.
        if (e.target.closest("[data-apply]")) { applyToJob(job); return; }

        // Jump straight into the practice test from the list.
        if (e.target.closest("[data-mock]")) { startMockTest(job); return; }

        openJob(job.id);
      });

      card.addEventListener("keydown", (e) => {
        // Inner buttons handle their own Enter / Space.
        if (e.target !== card) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openJob(job.id);
        }
      });

      el.jobsGrid.appendChild(card);
    });
  }

  function openJob(id) {
    const job = jobsById.get(id);
    if (!job) return;
    currentJobId = id;

    el.jobDetail.innerHTML = `
      <article class="job-detail">
        <header class="job-detail-head">
          <div class="job-badges">
            <span class="pill pill-primary">${escapeHtml(job.type)}</span>
            <span class="pill">${escapeHtml(job.mode)}</span>
            <span class="pill">${escapeHtml(domainLabel(job.domain))}</span>
          </div>
          <h2 class="job-detail-title">${escapeHtml(job.title)}</h2>
          <p class="job-detail-sub">${escapeHtml(job.team)} · ${openingsText(job.openings)} · Posted ${escapeHtml(job.posted)}</p>
        </header>

        <div class="job-facts">
          ${fact("Location", job.location)}
          ${fact("Stipend / CTC", job.stipend)}
          ${fact("Duration", job.duration)}
          ${fact("Experience", job.experience)}
        </div>

        <section class="job-block">
          <h3>About the role</h3>
          <p>${escapeHtml(job.summary)}</p>
        </section>

        <section class="job-block">
          <h3>What you'll do</h3>
          <ul>${job.responsibilities.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
        </section>

        <section class="job-block">
          <h3>What we're looking for</h3>
          <ul>${job.requirements.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
        </section>

        <section class="job-block">
          <h3>Skills screened for</h3>
          <div class="job-chip-row">${jobChips(job.skills)}</div>
        </section>

        <section class="job-block mock-cta">
          <h3>Prepare for this role</h3>
          <p>Take a short MCQ mock test built from the skills this role screens for.
             Mark your answers, see your score, then review every question with a short explanation.</p>
          <div class="mock-cta-row">
            <button type="button" class="btn-primary" id="mockStart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
                   stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
              Take mock test
            </button>
            <span class="job-actions-note">Practice only — this does not affect your application.</span>
          </div>
        </section>

        <div class="job-actions">
          <button type="button" class="btn-primary btn-lg" id="applyNow">Apply Now</button>
          <span class="job-actions-note">Job title and required skills will be pre-filled for screening.</span>
        </div>
      </article>
    `;

    el.jobDetail.querySelector("#applyNow").addEventListener("click", () => applyToJob(job));
    el.jobDetail.querySelector("#mockStart").addEventListener("click", () => startMockTest(job));
    showView("job");
  }

  // Apply Now → screening dashboard with the role's title + skills pre-filled.
  function applyToJob(job) {
    state.jobId = job.id;
    state.jobTitle = job.title;
    el.jobTitle.value = job.title;

    state.skills = job.skills.slice();
    state.queue = [];

    // Bring back any resumes already screened for this opening.
    const saved = readSession("job:" + job.id);
    state.candidates = saved && Array.isArray(saved.candidates) ? saved.candidates : [];
    if (saved && (saved.matchMode === "keyword" || saved.matchMode === "semantic")) {
      state.matchMode = saved.matchMode;
    }

    // Re-decide status so it matches the restored engine.
    state.candidates.forEach((c) => { if (c.parse.state === "done") applyScore(c); });

    renderSkills();
    renderQueue();
    renderPipeline();

    el.dashJobLabel.textContent = `Screening for: ${job.title}`;
    showView("dashboard");
  }

  el.jobBack.addEventListener("click", () => showView("openings"));
  el.dashBack.addEventListener("click", () => showView("openings"));
  el.navOpenings.addEventListener("click", () => showView("openings"));
  el.navHome.addEventListener("click", () => showView("home"));
  el.heroOpenings.addEventListener("click", () => showView("openings"));
  el.ctaOpenings.addEventListener("click", () => showView("openings"));
  el.heroHow.addEventListener("click", () => {
    document.getElementById("howItWorks").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* =========================================================
     Job opening CRUD — create / edit (dialog) and delete
     ========================================================= */
  const toLines = (text) => text.split("\n").map((l) => l.trim()).filter(Boolean);
  const toSkills = (text) => text.split(",").map((s) => s.trim()).filter(Boolean);

  function setJobStatus(text, kind) {
    el.jobStatus.textContent = text || "";
    el.jobStatus.className = "modal-status" + (kind ? " " + kind : "");
  }

  function openJobForm(job) {
    editingId = job ? job.id : null;
    el.jobDialogTitle.textContent = job ? "Edit job opening" : "Add job opening";
    el.jobSave.textContent = job ? "Save changes" : "Create opening";

    // Options come from jobs.js, so a new domain shows up here too.
    el.jfDomain.innerHTML = DOMAINS
      .map((d) => `<option value="${escapeHtml(d.id)}">${escapeHtml(d.label)}</option>`)
      .join("");
    el.jfDomain.value = job ? job.domain : (DOMAINS[0] ? DOMAINS[0].id : "other");

    el.jfTitle.value = job ? job.title : "";
    el.jfTeam.value = job ? job.team : "";
    el.jfLocation.value = job ? job.location : "";
    el.jfType.value = job ? job.type : "Internship";
    el.jfMode.value = job ? job.mode : "Hybrid";
    el.jfStipend.value = job ? job.stipend : "";
    el.jfDuration.value = job ? job.duration : "";
    el.jfExperience.value = job ? job.experience : "";
    el.jfOpenings.value = job ? job.openings : 1;
    el.jfSummary.value = job ? job.summary : "";
    el.jfResponsibilities.value = job ? job.responsibilities.join("\n") : "";
    el.jfRequirements.value = job ? job.requirements.join("\n") : "";
    el.jfSkills.value = job ? job.skills.join(", ") : "";

    setJobStatus("");

    if (typeof el.jobDialog.showModal === "function") {
      el.jobDialog.showModal();
    } else {
      el.jobDialog.setAttribute("open", "");
    }

    el.jfTitle.focus();
  }

  function saveJob() {
    const title = el.jfTitle.value.trim();
    const skills = toSkills(el.jfSkills.value);

    if (!title) { setJobStatus("A job title is required.", "err"); el.jfTitle.focus(); return; }
    if (!skills.length) { setJobStatus("Add at least one skill to screen for.", "err"); el.jfSkills.focus(); return; }

    const existing = editingId ? jobsById.get(editingId) : null;
    const previousTitle = existing ? existing.title : null;

    const record = {
      id: existing ? existing.id : uniqueId(title),
      title,
      team: el.jfTeam.value.trim() || "General",
      domain: el.jfDomain.value || "other",
      type: el.jfType.value,
      mode: el.jfMode.value,
      location: el.jfLocation.value.trim() || "Not specified",
      stipend: el.jfStipend.value.trim() || "Not disclosed",
      duration: el.jfDuration.value.trim() || "—",
      experience: el.jfExperience.value.trim() || "—",
      posted: existing ? existing.posted : "Just now",
      openings: Math.max(1, parseInt(el.jfOpenings.value, 10) || 1),
      summary: el.jfSummary.value.trim() || `${title} at TalentFlow.`,
      responsibilities: toLines(el.jfResponsibilities.value),
      requirements: toLines(el.jfRequirements.value),
      skills
    };

    if (existing) {
      Object.assign(existing, record);
    } else {
      jobs.unshift(record);
    }

    persistJobs();
    renderOpenings();

    // Keep anything already showing this role in sync with the edit.
    if (existing && currentJobId === existing.id) openJob(existing.id);
    if (previousTitle && state.jobTitle.trim() === previousTitle && previousTitle !== title) {
      state.jobTitle = title;
      el.jobTitle.value = title;
      el.dashJobLabel.textContent = `Screening for: ${title}`;
    }

    el.jobDialog.close();
  }

  function deleteJob(id) {
    const job = jobsById.get(id);
    if (!job) return;
    if (!window.confirm(`Delete “${job.title}”? This cannot be undone.`)) return;

    jobs = jobs.filter((j) => j.id !== id);

    // Remember that this seeded role was deleted, otherwise the next
    // loadJobs() merge would bring it back.
    if (!removedSeedIds.includes(id) && (window.JOB_OPENINGS || []).some((j) => j.id === id)) {
      removedSeedIds.push(id);
      try { localStorage.setItem(REMOVED_KEY, JSON.stringify(removedSeedIds)); } catch (_) { /* ignore */ }
    }

    persistJobs();
    renderOpenings();

    // Stop showing a description for a role that's gone.
    if (currentJobId === id) {
      currentJobId = null;
      if (!el.viewJob.classList.contains("hidden")) showView("openings");
    }
    if (state.jobTitle.trim() === job.title) el.dashJobLabel.textContent = "";
  }

  el.jobAdd.addEventListener("click", () => openJobForm(null));
  el.jobSave.addEventListener("click", saveJob);
  el.jobCancel.addEventListener("click", () => el.jobDialog.close());
  el.jobClose.addEventListener("click", () => el.jobDialog.close());

  /* =========================================================
     Mock test — MCQ online assessment for a role.
     The paper is built from the role's `skills`, so any opening
     (including ones you create) gets a relevant set of questions.
     ========================================================= */
  const mock = { job: null, questions: [], answers: [], index: 0, mode: "quiz" };

  function shuffle(list) {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  // Pick questions round-robin across the role's skills so every skill
  // gets covered before any skill repeats, then cap at MOCK_TEST_SIZE.
  function buildMockPaper(job) {
    const bank = window.MOCK_QUESTIONS || {};
    const size = window.MOCK_TEST_SIZE || 10;
    const lookup = new Map(Object.keys(bank).map((k) => [k.toLowerCase(), k]));

    const buckets = [];
    (job.skills || []).forEach((skill) => {
      const key = lookup.get(String(skill).trim().toLowerCase());
      if (!key) return;
      buckets.push(
        shuffle(bank[key]).map((q) => {
          // Shuffle the options too, tracking where the answer moved to.
          const correct = q.options[q.answer];
          const options = shuffle(q.options);
          return { q: q.q, options, answer: options.indexOf(correct), why: q.why, skill: key };
        })
      );
    });
    shuffle(buckets);

    const paper = [];
    for (let round = 0; paper.length < size; round++) {
      const before = paper.length;
      buckets.forEach((bucket) => {
        if (paper.length < size && bucket[round]) paper.push(bucket[round]);
      });
      if (paper.length === before) break;   // every bucket exhausted
    }
    return paper;
  }

  function setMockStatus(text, kind) {
    el.mockStatus.textContent = text || "";
    el.mockStatus.className = "modal-status" + (kind ? " " + kind : "");
  }

  function showMockMode(mode) {
    mock.mode = mode;
    const quiz = mode === "quiz";
    el.mockPrev.classList.toggle("hidden", !quiz);
    el.mockNext.classList.toggle("hidden", !quiz);
    el.mockSubmit.classList.toggle("hidden", !quiz);
    el.mockReview.classList.toggle("hidden", mode !== "result");
    el.mockBackToResult.classList.toggle("hidden", mode !== "review");
    el.mockRetake.classList.toggle("hidden", mode !== "result" && mode !== "review");

    if (quiz) {
      el.mockPrev.disabled = mock.index === 0;
      el.mockNext.disabled = mock.index === mock.questions.length - 1;
    }
  }

  function updateMockMeta() {
    const total = mock.questions.length;
    const answered = mock.answers.filter((a) => a != null).length;
    el.mockMeta.textContent =
      `${mock.job.title} · Question ${mock.index + 1} of ${total} · ${answered} answered`;
    el.mockProgressBar.style.width = `${((mock.index + 1) / total) * 100}%`;
  }

  function renderMockQuestion() {
    const q = mock.questions[mock.index];
    const picked = mock.answers[mock.index];

    el.mockBody.innerHTML = `
      <span class="pill pill-primary">${escapeHtml(q.skill)}</span>
      <p class="mock-question">${mock.index + 1}. ${escapeHtml(q.q)}</p>
      <div class="mock-options">
        ${q.options
          .map(
            (opt, i) => `
          <label class="mock-option${picked === i ? " selected" : ""}">
            <input type="radio" name="mockOpt" value="${i}"${picked === i ? " checked" : ""} />
            <span>${escapeHtml(opt)}</span>
          </label>`
          )
          .join("")}
      </div>
    `;

    updateMockMeta();
  }

  function renderMockResult() {
    const total = mock.questions.length;
    const correct = mock.questions.reduce(
      (n, q, i) => n + (mock.answers[i] === q.answer ? 1 : 0), 0);
    const pct = total ? Math.round((correct / total) * 100) : 0;
    const passed = pct >= 50;

    const bySkill = new Map();
    mock.questions.forEach((q, i) => {
      const row = bySkill.get(q.skill) || { correct: 0, total: 0 };
      row.total += 1;
      if (mock.answers[i] === q.answer) row.correct += 1;
      bySkill.set(q.skill, row);
    });

    el.mockBody.innerHTML = `
      <div class="mock-result">
        <div class="mock-score${passed ? " ok" : " bad"}">
          <span class="mock-score-pct">${pct}%</span>
          <span class="mock-score-sub">${correct} / ${total} correct</span>
        </div>
        <h4 class="mock-result-title">${passed ? "Solid attempt!" : "Keep practising"}</h4>
        <p class="mock-result-text">
          You answered ${correct} of ${total} questions correctly.
          Open the review to see short explanations for every question — right and wrong.
        </p>
      </div>
      <div class="mock-breakdown">
        <h4>By skill</h4>
        ${[...bySkill]
          .map(([skill, row]) => {
            const skillPct = Math.round((row.correct / row.total) * 100);
            return `
            <div class="mock-breakdown-row">
              <span class="mock-breakdown-name">${escapeHtml(skill)}</span>
              <span class="mock-breakdown-bar"><span style="width:${skillPct}%"></span></span>
              <span class="mock-breakdown-val">${row.correct}/${row.total}</span>
            </div>`;
          })
          .join("")}
      </div>
    `;

    el.mockMeta.textContent = `${mock.job.title} · Result`;
    el.mockProgressBar.style.width = "100%";
    setMockStatus("");
  }

  function renderMockReview() {
    el.mockBody.innerHTML = mock.questions
      .map((q, i) => {
        const picked = mock.answers[i];
        const ok = picked === q.answer;
        return `
        <article class="mock-review ${ok ? "ok" : "bad"}">
          <div class="mock-review-head">
            <span class="pill ${ok ? "pill-ok" : "pill-bad"}">${ok ? "Correct" : "Incorrect"}</span>
            <span class="mock-review-skill">${escapeHtml(q.skill)}</span>
          </div>
          <p class="mock-review-question">${i + 1}. ${escapeHtml(q.q)}</p>
          <p class="mock-review-line"><strong>Your answer:</strong>
            ${picked == null ? "<em>Not answered</em>" : escapeHtml(q.options[picked])}</p>
          ${ok ? "" : `<p class="mock-review-line"><strong>Correct answer:</strong>
            ${escapeHtml(q.options[q.answer])}</p>`}
          <p class="mock-review-why"><strong>Why:</strong> ${escapeHtml(q.why)}</p>
        </article>`;
      })
      .join("");

    el.mockMeta.textContent = `${mock.job.title} · Review — wrong answers and explanations`;
    el.mockProgressBar.style.width = "100%";
    setMockStatus("");
  }

  function startMockTest(job) {
    mock.job = job;
    mock.questions = buildMockPaper(job);
    mock.answers = mock.questions.map(() => null);
    mock.index = 0;

    el.mockTitle.textContent = `Mock test · ${job.title}`;

    if (!mock.questions.length) {
      el.mockMeta.textContent = "";
      el.mockProgressBar.style.width = "0%";
      el.mockBody.innerHTML = `
        <p class="mock-empty">
          No mock questions exist for this role's skills yet.
          Add questions in <strong>mock-tests.js</strong> using the exact skill spelling and they
          will show up here.
        </p>`;
      showMockMode("empty");
    } else {
      setMockStatus("");
      renderMockQuestion();
      showMockMode("quiz");
    }

    if (!el.mockDialog.open) {
      if (typeof el.mockDialog.showModal === "function") el.mockDialog.showModal();
      else el.mockDialog.setAttribute("open", "");
    }
  }

  el.mockBody.addEventListener("change", (e) => {
    const input = e.target.closest('input[name="mockOpt"]');
    if (!input) return;
    mock.answers[mock.index] = Number(input.value);
    el.mockBody.querySelectorAll(".mock-option").forEach((label) => {
      label.classList.toggle("selected", label.contains(input));
    });
    updateMockMeta();
    el.mockNext.disabled = mock.index === mock.questions.length - 1;
  });

  el.mockPrev.addEventListener("click", () => {
    if (mock.index === 0) return;
    mock.index -= 1;
    renderMockQuestion();
    showMockMode("quiz");
  });

  el.mockNext.addEventListener("click", () => {
    if (mock.index >= mock.questions.length - 1) return;
    mock.index += 1;
    renderMockQuestion();
    showMockMode("quiz");
  });

  el.mockSubmit.addEventListener("click", () => {
    const unanswered = mock.answers.filter((a) => a == null).length;
    if (unanswered && !window.confirm(
      `${unanswered} question${unanswered === 1 ? "" : "s"} not answered. Submit anyway?`)) return;
    renderMockResult();
    showMockMode("result");
  });

  el.mockReview.addEventListener("click", () => {
    renderMockReview();
    showMockMode("review");
  });

  el.mockBackToResult.addEventListener("click", () => {
    renderMockResult();
    showMockMode("result");
  });

  el.mockRetake.addEventListener("click", () => startMockTest(mock.job));

  el.mockClose.addEventListener("click", () => el.mockDialog.close());

  /* ---------------- Init ---------------- */
  if (!window.ResumeParser) {
    console.error("ResumeParser failed to load — pdf-parser.js missing.");
  }

  renderSuggested();
  renderSkills();
  renderQueue();
  renderPipeline();

  renderOpenings();
  showView("home");
})();
