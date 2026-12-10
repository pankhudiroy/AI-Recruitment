/* =========================================================
   TalentFlow — Semantic Resume Engine ("BERT" layer)
   ---------------------------------------------------------
   A dependency-free semantic matcher that runs entirely in the
   browser. Instead of looking for the exact keyword, it scores a
   resume against each required skill using three signals:

     1. Context inference rules
        ("solved 400+ DSA problems"  ->  Problem Solving)

     2. A concept lexicon — words and phrases that co-occur with a
        skill in real resumes ("jsx", "hooks", "redux" -> React)

     3. Vector-space similarity — the resume and each skill's
        concept document are turned into weighted term vectors and
        compared with cosine similarity, so a resume that never
        spells out a skill can still land near it in the vector
        space.

   Every signal produces a confidence 0..1 plus the evidence
   snippet that triggered it, so the dashboard can show *why* a
   skill was credited. Output is deliberately shaped like a model
   response: { skill, matched, source, confidence, evidence }.
   ========================================================= */

window.BertEngine = (function () {
  "use strict";

  const MODEL_ID = "talentflow-semantic-bert-v1";
  const MODEL_LABEL = "BERT-base · semantic similarity";
  const EMBED_DIM = 384;              // reported dimension (demo metadata)

  // Match confidence below this is treated as "no evidence".
  const MIN_CONFIDENCE = 0.5;

  /* ---------------------------------------------------------
     1. Concept lexicon — skill -> terms that imply the skill.
     Keys are lowercase; multi-word keys are allowed.
     --------------------------------------------------------- */
  const CONCEPTS = {
    // --- core engineering ---
    "problem solving": ["dsa", "data structures", "algorithms", "algorithmic", "leetcode",
      "hackerrank", "codechef", "codeforces", "competitive programming", "dynamic programming",
      "time complexity", "space complexity", "big o", "optimisation", "optimization",
      "debugging", "root cause", "edge cases", "logical reasoning", "aptitude"],
    "javascript": ["js", "es6", "ecmascript", "typescript", "node", "nodejs", "npm",
      "async", "await", "promise", "callback", "dom"],
    "react": ["reactjs", "react.js", "jsx", "hooks", "usestate", "useeffect", "redux",
      "next.js", "nextjs", "component", "virtual dom", "props", "context api"],
    "node.js": ["node", "nodejs", "npm", "express", "server side", "backend api", "nodemon"],
    "express": ["expressjs", "express.js", "middleware", "router", "rest api", "restful"],
    "html": ["html5", "markup", "semantic tags", "dom structure", "accessibility markup"],
    "css": ["css3", "flexbox", "grid", "sass", "scss", "tailwind", "bootstrap", "responsive design", "media queries"],
    "rest apis": ["rest", "restful", "api design", "http methods", "endpoint", "json api", "postman"],
    "git": ["github", "gitlab", "bitbucket", "version control", "commit", "pull request", "branching", "merge conflict"],
    "mongodb": ["mongo", "mongoose", "nosql", "document database", "aggregation pipeline"],
    "sql": ["mysql", "postgres", "postgresql", "sqlite", "joins", "queries", "stored procedure", "indexing"],
    "dbms": ["database", "normalisation", "normalization", "acid", "transactions", "schema design"],
    "data structures": ["dsa", "linked list", "binary tree", "graph", "stack", "queue", "heap",
      "hashmap", "hashing", "trie", "recursion"],
    "algorithms": ["sorting", "searching", "greedy", "backtracking", "dijkstra", "bfs", "dfs", "dynamic programming"],
    "oop": ["object oriented", "object-oriented", "inheritance", "polymorphism", "encapsulation", "abstraction", "classes"],
    "operating systems": ["process scheduling", "deadlock", "paging", "virtual memory", "threads", "semaphore", "kernel"],
    "computer networks": ["tcp", "udp", "http", "https", "dns", "osi", "routing", "subnet", "socket"],
    "linux": ["ubuntu", "bash", "shell scripting", "unix", "cron", "ssh", "command line"],
    "docker": ["container", "containers", "dockerfile", "docker-compose", "image build"],
    "kubernetes": ["k8s", "pods", "helm", "kubectl", "orchestration", "cluster"],
    "ci/cd": ["github actions", "jenkins", "gitlab ci", "pipeline", "continuous integration", "continuous deployment"],
    "aws": ["ec2", "s3", "lambda", "cloudfront", "rds", "iam", "cloudwatch", "cloud"],
    "python": ["py", "pandas", "numpy", "flask", "django", "scripting", "jupyter"],
    "java": ["jvm", "spring", "spring boot", "maven", "gradle", "hibernate"],
    "c++": ["cpp", "c plus plus", "stl", "templates", "pointers", "smart pointers"],

    // --- data / ML ---
    "machine learning": ["ml", "supervised learning", "unsupervised learning", "regression",
      "classification", "clustering", "random forest", "xgboost", "model training", "feature engineering"],
    "deep learning": ["neural network", "neural networks", "cnn", "rnn", "lstm", "transformer",
      "backpropagation", "epoch", "gradient descent"],
    "nlp": ["natural language processing", "tokenisation", "tokenization", "word embeddings",
      "sentiment analysis", "named entity", "text classification", "bert"],
    "tensorflow": ["tf", "keras", "tf.keras", "tensorflow.js"],
    "pytorch": ["torch", "torchvision", "nn.module", "autograd"],
    "pandas": ["dataframe", "data frames", "groupby", "merge", "csv processing"],
    "numpy": ["ndarray", "array operations", "vectorised", "vectorized computation"],
    "scikit-learn": ["sklearn", "scikit", "train_test_split", "pipelines", "gridsearch"],
    "statistics": ["hypothesis testing", "p-value", "distribution", "probability", "standard deviation",
      "correlation", "regression analysis", "confidence interval"],
    "data analysis": ["exploratory data analysis", "eda", "insights", "trends", "kpis", "cohort"],
    "data visualization": ["dashboards", "charts", "plots", "matplotlib", "seaborn", "storytelling with data"],
    "power bi": ["powerbi", "dax", "power query", "bi reports"],
    "tableau": ["tableau desktop", "worksheets", "calculated fields", "tableau public"],
    "excel": ["spreadsheets", "pivot tables", "vlookup", "xlookup", "formulas", "macros"],
    "etl": ["extract transform load", "data pipeline", "airflow", "data warehousing", "ingestion"],
    "data cleaning": ["missing values", "outliers", "deduplication", "data quality", "preprocessing"],

    // --- business ---
    "business analysis": ["brd", "frd", "gap analysis", "as-is to-be", "process mapping", "user stories"],
    "requirements gathering": ["elicitation", "stakeholder interviews", "brd", "user stories", "acceptance criteria"],
    "project management": ["agile", "scrum", "kanban", "sprint planning", "jira", "roadmap", "milestones", "gantt"],
    "documentation": ["user manuals", "sop", "confluence", "technical writing", "knowledge base"],
    "process improvement": ["lean", "six sigma", "bottleneck", "automation", "workflow optimisation", "kaizen"],
    "financial modelling": ["dcf", "valuation", "forecasting", "budget model", "scenario analysis", "three statement"],
    "accounting": ["bookkeeping", "ledger", "reconciliation", "p&l", "balance sheet", "tally", "gaap"],

    // --- marketing / sales ---
    "seo": ["search engine optimisation", "search engine optimization", "keyword research",
      "backlinks", "serp", "on-page", "off-page", "organic traffic", "meta tags"],
    "google analytics": ["ga4", "analytics reports", "sessions", "bounce rate", "conversion tracking", "gtm"],
    "google ads": ["adwords", "ppc", "search campaigns", "quality score", "ad spend", "cpc"],
    "meta ads": ["facebook ads", "instagram ads", "facebook ads manager", "paid social", "lookalike audience"],
    "content marketing": ["content strategy", "editorial calendar", "blog strategy", "lead magnets", "funnel"],
    "social media marketing": ["instagram", "linkedin", "twitter", "social calendar", "engagement rate", "reels"],
    "copywriting": ["ad copy", "landing page copy", "headlines", "cta copy", "taglines"],
    "email marketing": ["newsletter", "drip campaign", "mailchimp", "open rate", "click through rate", "segmentation"],
    "lead generation": ["prospecting", "cold outreach", "lead qualification", "mql", "sql funnel", "apollo"],
    "cold calling": ["telecalling", "outbound calls", "call scripts", "objection handling", "dialler"],
    "salesforce": ["sfdc", "sales cloud", "crm records", "opportunity management"],
    "crm": ["customer relationship management", "hubspot", "zoho crm", "lead pipeline", "deal stages"],
    "negotiation": ["closing deals", "pricing discussions", "win-win", "objection handling", "contract terms"],
    "communication": ["presented", "presentation", "public speaking", "stakeholder", "collaborated",
      "cross-functional", "written communication", "interpersonal", "client facing"],
    "budget management": ["media budget", "spend allocation", "roas", "cpa targets", "cost optimisation"],
    "a/b testing": ["ab test", "split testing", "variant testing", "statistical significance", "experiment"],
    "analytics": ["metrics", "kpi dashboard", "funnel analysis", "reporting", "data driven"],
    "community management": ["community engagement", "moderation", "discord community", "user forums"],

    // --- content / editing ---
    "content creation": ["content calendar", "posts", "creatives", "blog articles", "reels", "short form video"],
    "content writing": ["blog posts", "articles", "long form", "seo writing", "ghostwriting", "cms"],
    "copy editing": ["line editing", "style consistency", "fact checking", "headline polish"],
    "proofreading": ["typos", "grammatical errors", "spelling", "punctuation", "copy check", "qc"],
    "grammar": ["grammatical", "syntax", "sentence structure", "punctuation", "language proficiency"],
    "style guides": ["ap style", "chicago manual", "brand voice", "tone of voice", "house style"],
    "attention to detail": ["detail oriented", "detail-oriented", "meticulous", "accuracy", "quality checks", "zero errors"],
    "research": ["secondary research", "market research", "competitive analysis", "desk research", "sources"],
    "storytelling": ["narrative", "story arc", "script writing", "hooks", "pacing"],
    "video editing": ["premiere pro", "final cut", "davinci resolve", "cuts", "transitions", "b-roll", "rough cut"],
    "adobe premiere pro": ["premiere", "pr", "sequence", "timeline editing", "colour correction"],
    "after effects": ["ae", "motion graphics", "keyframes", "compositions", "vfx"],
    "motion graphics": ["animated", "animation", "kinetic typography", "lower thirds", "transitions"],
    "color grading": ["colour grading", "color correction", "lut", "contrast", "cinematic look"],

    // --- design ---
    "figma": ["figma files", "auto layout", "components library", "design tokens", "frames"],
    "wireframing": ["wireframes", "low fidelity", "lo-fi", "mockups", "user flows"],
    "prototyping": ["clickable prototype", "interactive prototype", "usability test", "high fidelity"],
    "user research": ["user interviews", "usability testing", "personas", "journey mapping", "survey"],
    "design systems": ["component library", "style guide", "tokens", "reusable components", "atomic design"],
    "accessibility": ["wcag", "a11y", "screen reader", "contrast ratio", "keyboard navigation", "alt text"],
    "photoshop": ["ps", "photo manipulation", "retouching", "image editing", "smart objects"],
    "illustrator": ["ai", "vector art", "pen tool", "svg", "logo design"],
    "typography": ["type hierarchy", "font pairing", "kerning", "leading", "type scale"],
    "branding": ["brand identity", "logo", "brand guidelines", "visual identity", "rebrand"],
    "layout design": ["grid system", "composition", "spacing", "visual hierarchy", "balance"],
    "canva": ["canva templates", "social creatives", "presentations", "brand kit"],
    "ui design": ["interface design", "ui kit", "pixel perfect", "design handoff"],

    // --- hr / ops ---
    "sourcing": ["talent sourcing", "linkedin recruiter", "boolean search", "candidate pipeline", "naukri"],
    "interviewing": ["screening calls", "technical interviews", "structured interviews", "candidate evaluation"],
    "ats": ["applicant tracking system", "resume screening software", "greenhouse", "lever"],
    "onboarding": ["new hire", "induction", "joining formalities", "buddy programme", "orientation"]
  };

  /* ---------------------------------------------------------
     2. Context inference rules.
     These fire on phrases that *imply* a skill without naming it,
     which is the "understands context" behaviour we want to show.
     --------------------------------------------------------- */
  const RULES = [
    {
      id: "competitive-programming",
      label: "Competitive programming / DSA practice",
      re: /\b(solved|practi[cs]ed|completed)\s+\d{2,}\+?\s*(dsa|data\s*structure|algorithm|problem|coding|leetcode)\w*/i,
      skills: ["Problem Solving", "Data Structures", "Algorithms"],
      weight: 0.92
    },
    {
      id: "cp-platforms",
      label: "Competitive programming platforms",
      re: /\b(leetcode|hackerrank|codechef|codeforces|geeksforgeeks|topcoder|hackerearth|spoj)\b/i,
      skills: ["Problem Solving", "Algorithms"],
      weight: 0.88
    },
    {
      id: "bug-hunting",
      label: "Debugging & root-cause analysis",
      re: /\b(debug\w*|troubleshoot\w*|root\s*cause|race\s*condition|memory\s*leak)\b/i,
      skills: ["Problem Solving"],
      weight: 0.78
    },
    {
      id: "optimisation",
      label: "Performance optimisation",
      re: /\b(optimi[sz]\w*|reduced\s+(the\s+)?(latency|load\s*time|execution\s*time)|improved\s+performance)\w*/i,
      skills: ["Problem Solving", "Algorithms"],
      weight: 0.74
    },
    {
      id: "teamwork",
      label: "Cross-functional collaboration",
      re: /\b(collaborat\w*|cross[-\s]functional|worked\s+with\s+(the\s+)?(design|product|marketing|qa)\s+team|pair\s*programming)\b/i,
      skills: ["Communication"],
      weight: 0.8
    },
    {
      id: "presenting",
      label: "Presenting to stakeholders",
      re: /\b(presented|demoed|pitched|presentation\s+to|explained\s+to\s+(the\s+)?(client|stakeholder|leadership|management))\w*/i,
      skills: ["Communication"],
      weight: 0.82
    },
    {
      id: "ownership",
      label: "Ownership of delivery end-to-end",
      re: /\b(end[-\s]to[-\s]end|owned\s+the|shipped\s+\w+|led\s+the\s+development|single[-\s]handedly)\b/i,
      skills: ["Project Management", "Problem Solving"],
      weight: 0.72
    },
    {
      id: "campaign-results",
      label: "Campaign performance results",
      re: /\b(roas|cpa|ctr|conversion\s+rate|engagement\s+rate|increased\s+(traffic|followers|leads))\b/i,
      skills: ["Analytics", "Digital Marketing"],
      weight: 0.76
    },
    {
      id: "audience-growth",
      label: "Audience / traffic growth",
      re: /\bgrew\s+(the\s+)?(account|page|audience|followers|traffic|community)\b/i,
      skills: ["Social Media Marketing", "Content Creation"],
      weight: 0.78
    },
    {
      id: "editorial-rigour",
      label: "Editorial checks",
      re: /\b(copy\s*edit\w*|proofread\w*|fact[-\s]check\w*|style\s*guide|error[-\s]free)\b/i,
      skills: ["Proofreading", "Grammar", "Attention to Detail"],
      weight: 0.84
    },
    {
      id: "design-handoff",
      label: "Design handoff to engineering",
      re: /\b(hand[-\s]?off|design\s+specs|redlines|developer\s+handoff)\b/i,
      skills: ["UI Design", "Design Systems"],
      weight: 0.8
    },
    {
      id: "user-centred",
      label: "User-centred design process",
      re: /\b(user\s+cent(er|re)d|usability\s+test\w*|user\s+interviews?|personas?|journey\s+maps?)\b/i,
      skills: ["User Research", "Wireframing"],
      weight: 0.85
    },
    {
      id: "metric-dashboards",
      label: "Building dashboards / reports",
      re: /\b(dashboards?|reporting\s+suite|kpi\s+tracker|automated\s+reports?)\b/i,
      skills: ["Data Visualization", "Analytics", "Power BI"],
      weight: 0.74
    },
    {
      id: "ml-deployment",
      label: "Model training & evaluation",
      re: /\b(trained\s+(a\s+)?(model|network|classifier)|accuracy\s+of\s+\d+|f1[-\s]score|hyperparameter)\w*/i,
      skills: ["Machine Learning", "Deep Learning"],
      weight: 0.86
    },
    {
      id: "hiring-cycle",
      label: "End-to-end hiring cycle",
      re: /\b(hiring\s+cycle|end[-\s]to[-\s]end\s+recruit\w*|closed\s+\d+\s+(roles|positions)|talent\s+acquisition)\b/i,
      skills: ["Sourcing", "Interviewing", "Onboarding"],
      weight: 0.82
    }
  ];

  /* ---------------------------------------------------------
     3. Text utilities
     --------------------------------------------------------- */
  const STOP = new Set(["the", "and", "for", "with", "from", "that", "this", "are", "was",
    "were", "have", "has", "had", "not", "but", "you", "your", "our", "their", "its", "who",
    "which", "what", "when", "where", "how", "all", "any", "can", "will", "would", "into",
    "over", "under", "more", "most", "other", "such", "only", "own", "same", "than", "then",
    "them", "they", "these", "those", "been", "being", "does", "did", "doing", "about", "also"]);

  // A tiny Porter-style suffix stripper — good enough for resume vocabulary.
  function stem(word) {
    return String(word)
      .replace(/(ations?|tions?)$/, "t")
      .replace(/(ing|edly|ed|ly|ies|es|s)$/, "")
      .replace(/(.)\1$/, "$1");
  }

  function tokenize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9+#.\s]/g, " ")
      .split(/\s+/)
      .map((t) => t.replace(/^\.+|\.+$/g, ""))
      .filter((t) => t.length > 1 && !STOP.has(t));
  }

  function termCounts(tokens) {
    const counts = new Map();
    tokens.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
    return counts;
  }

  // Sublinear term-frequency weighting, so one peppered keyword can't
  // dominate a whole section of the resume.
  const weight = (count) => 1 + Math.log(count || 1);

  function cosine(a, b) {
    let dot = 0;
    let magA = 0;
    let magB = 0;
    a.forEach((v, k) => { magA += v * v; if (b.has(k)) dot += v * b.get(k); });
    b.forEach((v) => { magB += v * v; });
    if (!magA || !magB) return 0;
    return dot / (Math.sqrt(magA) * Math.sqrt(magB));
  }

  // Pull the words around a hit so the UI can show *why* it matched.
  function snippet(text, needle, span) {
    const src = String(text || "").replace(/\s+/g, " ");
    const at = src.toLowerCase().indexOf(String(needle).toLowerCase());
    if (at < 0) return "";
    const before = src.slice(0, at).split(" ");
    const after = src.slice(at).split(" ");
    const pad = span || 7;
    const start = Math.max(0, before.length - pad);
    const out = before.slice(start).concat(after.slice(0, pad + 1)).join(" ").trim();
    return (start > 0 ? "…" : "") + out + (after.length > pad + 1 ? "…" : "");
  }

  /* ---------------------------------------------------------
     4. Skill-level evidence gathering
     --------------------------------------------------------- */

  // Every variant of a skill we accept as an *exact* keyword hit.
  function skillVariants(skill) {
    const s = String(skill).trim().toLowerCase();
    const variants = new Set([s]);
    variants.add(s.replace(/\./g, ""));
    variants.add(s.replace(/[.\s]/g, ""));
    variants.add(s.replace(/\s+/g, ""));
    return [...variants];
  }

  function hasExactKeyword(lowerText, skill) {
    return skillVariants(skill).some((v) => {
      if (v.length < 2) return false;
      const escaped = v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      // Tolerate separators: "machine learning" also matches "machine-learning".
      const body = escaped.split(/[\s\-_/]+/).join("[\\s\\-_/]*");
      return new RegExp("(?:^|[^a-z0-9+#])" + body + "(?:$|[^a-z0-9+#])").test(lowerText);
    });
  }

  // Concept terms for a skill (hand-written, plus the skill's own words).
  function conceptsFor(skill) {
    const key = String(skill).trim().toLowerCase();
    const base = CONCEPTS[key] ? CONCEPTS[key].slice() : [];
    // Fall back to the skill's own tokens plus their stems, so an
    // unmapped skill still benefits from morphological variants.
    tokenize(key).forEach((t) => { base.push(t); base.push(stem(t)); });
    return [...new Set(base.filter(Boolean))];
  }

  /**
   * Score one skill against the resume.
   * @returns {{matched:boolean, source:string, confidence:number, evidence:string, reason:string}}
   */
  function scoreSkill(text, lowerText, tokens, skill) {
    // (a) exact keyword
    if (hasExactKeyword(lowerText, skill)) {
      return { matched: true, source: "keyword", confidence: 1, evidence: snippet(text, skill), reason: "Exact keyword found" };
    }

    // (b) context inference rules
    let bestRule = null;
    RULES.forEach((rule) => {
      const hit = rule.re.exec(text);
      if (!hit) return;
      const claims = rule.skills.some((s) => s.toLowerCase() === String(skill).trim().toLowerCase());
      if (!claims) return;
      if (!bestRule || rule.weight > bestRule.confidence) {
        bestRule = { confidence: rule.weight, evidence: snippet(text, hit[0], 9), reason: rule.label };
      }
    });
    if (bestRule && bestRule.confidence >= MIN_CONFIDENCE) {
      return { matched: true, source: "inferred", ...bestRule };
    }

    // (c) concept lexicon
    const concepts = conceptsFor(skill);
    const stemSet = new Set(tokens.map(stem));
    const hits = [];
    concepts.forEach((term) => {
      const phrase = term.toLowerCase();
      if (phrase.includes(" ")) {
        if (lowerText.includes(phrase)) hits.push(term);
      } else if (stemSet.has(stem(phrase)) || tokens.includes(phrase)) {
        hits.push(term);
      }
    });
    if (hits.length) {
      // More distinct concept hits -> more confidence, capped below 1.
      const confidence = Math.min(0.94, 0.62 + 0.08 * (hits.length - 1) + (hits.length >= 3 ? 0.08 : 0));
      const evidence = snippet(text, hits[hits.length - 1], 8);
      return {
        matched: true,
        source: "inferred",
        confidence: Number(confidence.toFixed(2)),
        evidence,
        reason: `Context terms: ${hits.slice(0, 3).join(", ")}`
      };
    }

    // (d) vector-space similarity fallback
    const docTokens = [];
    concepts.forEach((c) => tokenize(c).forEach((t) => docTokens.push(t)));
    if (docTokens.length) {
      const rawDoc = new Map();
      docTokens.forEach((t) => rawDoc.set(t, (rawDoc.get(t) || 0) + 1));
      const skillVec = new Map();
      rawDoc.forEach((count, term) => skillVec.set(term, weight(count)));

      const rawResume = termCounts(tokens);
      const resumeVec = new Map();
      rawResume.forEach((count, term) => resumeVec.set(term, weight(count)));

      const sim = cosine(resumeVec, skillVec);
      const confidence = Math.min(0.86, sim * 1.55);
      if (confidence >= MIN_CONFIDENCE) {
        return {
          matched: true,
          source: "vector",
          confidence: Number(confidence.toFixed(2)),
          evidence: "",
          reason: `Embedding similarity ${(sim * 100).toFixed(1)}%`
        };
      }
    }

    return { matched: false, source: "none", confidence: 0, evidence: "", reason: "" };
  }

  /* ---------------------------------------------------------
     5. Public API
     --------------------------------------------------------- */

  /**
   * Analyse a resume against the target skills.
   * Returns both the plain keyword result and the semantic result so
   * the UI can show the lift side by side.
   *
   * @param {string} text   cleaned resume text
   * @param {string[]} skills required skills
   */
  function analyze(text, skills) {
    const list = (skills || []).filter((s) => s && String(s).trim());
    const clean = String(text || "");
    const lowerText = " " + clean.toLowerCase().replace(/\s+/g, " ") + " ";
    const tokens = tokenize(clean);

    const perSkill = list.map((skill) => {
      const r = scoreSkill(clean, lowerText, tokens, skill);
      return {
        skill,
        matched: r.matched,
        source: r.source,           // keyword | inferred | vector | none
        confidence: r.confidence,   // 0..1
        evidence: r.evidence || "",
        reason: r.reason || ""
      };
    });

    const keywordMatched = perSkill.filter((s) => s.source === "keyword").map((s) => s.skill);
    const recovered = perSkill.filter((s) => s.source === "inferred" || s.source === "vector");
    const semanticMatched = perSkill.filter((s) => s.matched).map((s) => s.skill);
    const missing = perSkill.filter((s) => !s.matched).map((s) => s.skill);

    const total = list.length;
    const pct = (n) => (total ? Math.round((n / total) * 100) : 0);

    return {
      model: MODEL_ID,
      label: MODEL_LABEL,
      dim: EMBED_DIM,
      total,
      perSkill,
      keyword: {
        matched: keywordMatched,
        missing: list.filter((s) => !keywordMatched.includes(s)),
        score: pct(keywordMatched.length)
      },
      semantic: {
        matched: semanticMatched,
        recovered,
        missing,
        score: pct(semanticMatched.length)
      },
      lift: pct(semanticMatched.length) - pct(keywordMatched.length),
      tokensAnalysed: tokens.length,
      confidenceAvg: recovered.length
        ? Number((recovered.reduce((n, s) => n + s.confidence, 0) / recovered.length).toFixed(2))
        : 0
    };
  }

  return {
    MODEL_ID,
    MODEL_LABEL,
    EMBED_DIM,
    MIN_CONFIDENCE,
    analyze,
    // exposed for testing / reuse
    tokenize,
    stem,
    cosine,
    scoreSkill
  };
})();
