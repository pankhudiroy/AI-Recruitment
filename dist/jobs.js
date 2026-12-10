/* =========================================================
   TalentFlow — Job openings.
   Each opening drives three things:
     · the job description page (what you'll do, location, stipend …)
     · the "Apply Now" pre-fill (title + required skills)
     · the mock test paper (questions are pulled from `skills`)

   `domain` is the filter the role sits under — the chip list lives
   in JOB_DOMAINS right below, so add a domain there to add a chip.
   `skills` must be the exact list the screener matches against.
   To add a role, copy a block below and edit the fields.
   ========================================================= */

window.JOB_DOMAINS = [
  { id: "tech", label: "Tech Jobs" },
  { id: "data", label: "Data Jobs" },
  { id: "sales-marketing", label: "Sales & Marketing" },
  { id: "editing", label: "Editing Jobs" },
  { id: "design", label: "Design Jobs" },
  { id: "hr-ops", label: "HR & Ops Jobs" },
  { id: "finance", label: "Finance Jobs" },
  { id: "other", label: "Other" }
];

window.JOB_OPENINGS = [
  /* ---------------- Technology ---------------- */
  {
    id: "web-dev-intern",
    title: "Web Development Intern",
    team: "Web Engineering",
    domain: "tech",
    type: "Internship",
    mode: "Hybrid",
    location: "Bengaluru, India",
    stipend: "₹25,000 / month",
    duration: "6 months",
    experience: "0–1 years",
    posted: "2 days ago",
    openings: 3,
    summary: "Build and ship user-facing features across our React + Node.js stack.",
    responsibilities: [
      "Build responsive UI components in React from design mockups.",
      "Write and consume REST APIs with Node.js and Express.",
      "Work with MongoDB — queries, schemas and basic data modelling.",
      "Debug issues across the front end and back end, and write tests.",
      "Ship your work weekly with code reviews from senior engineers."
    ],
    requirements: [
      "Final-year student or recent graduate in CS / IT or a related field.",
      "Solid fundamentals in HTML, CSS and JavaScript.",
      "Familiarity with React and at least one Node.js project.",
      "A GitHub profile or portfolio we can look at.",
      "Eagerness to learn and take feedback well."
    ],
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "MongoDB", "Git"]
  },
  {
    id: "sde-intern",
    title: "Software Engineer Intern",
    team: "Core Platform",
    domain: "tech",
    type: "Internship",
    mode: "Remote",
    location: "Remote (India)",
    stipend: "₹30,000 / month",
    duration: "6 months",
    experience: "0–1 years",
    posted: "1 day ago",
    openings: 4,
    summary: "Solve real engineering problems and grow into a strong generalist engineer.",
    responsibilities: [
      "Write clean, well-tested code in Java or Python.",
      "Work on backend services, tooling and internal platforms.",
      "Apply data structures and algorithms to real problems.",
      "Participate in code reviews, standups and design discussions.",
      "Own a feature end to end with mentorship."
    ],
    requirements: [
      "Strong grasp of data structures and algorithms.",
      "Proficiency in at least one of Java, Python or C++.",
      "Understanding of databases and SQL.",
      "Comfort with Git and the command line.",
      "Final-year student or recent graduate in CS / IT."
    ],
    skills: ["Java", "Python", "Data Structures", "Algorithms", "SQL", "Git", "Docker"]
  },
  {
    id: "sde-1",
    title: "Software Engineer I",
    team: "Core Platform",
    domain: "tech",
    type: "Full-time",
    mode: "Hybrid",
    location: "Bengaluru, India",
    stipend: "₹12–18 LPA",
    duration: "Full-time",
    experience: "1–3 years",
    posted: "1 week ago",
    openings: 2,
    summary: "Design and build production systems that serve thousands of recruiters.",
    responsibilities: [
      "Design, build and own backend services in production.",
      "Write maintainable services with strong test coverage.",
      "Review code and mentor interns on your team.",
      "Profile and improve performance and reliability.",
      "Collaborate with product and design on new features."
    ],
    requirements: [
      "1–3 years of professional software engineering experience.",
      "Strong data structures, algorithms and problem-solving skills.",
      "Experience with relational databases and REST API design.",
      "Familiarity with cloud platforms (AWS) and containers.",
      "Good written and verbal communication."
    ],
    skills: [
      "Java",
      "Python",
      "Data Structures",
      "Algorithms",
      "System Design",
      "SQL",
      "Docker",
      "AWS",
      "Git"
    ]
  },
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    team: "Web Engineering",
    domain: "tech",
    type: "Full-time",
    mode: "Hybrid",
    location: "Bengaluru, India",
    stipend: "₹8–14 LPA",
    duration: "Full-time",
    experience: "1–3 years",
    posted: "5 days ago",
    openings: 2,
    summary: "Craft fast, accessible interfaces that recruiters love to use.",
    responsibilities: [
      "Build polished, accessible UI with React and TypeScript.",
      "Turn designs into pixel-accurate, responsive interfaces.",
      "Integrate REST APIs and manage client-side state cleanly.",
      "Improve performance, accessibility and browser compatibility.",
      "Maintain reusable components in our design system."
    ],
    requirements: [
      "1–3 years of front-end experience with React.",
      "Strong HTML, CSS and modern JavaScript skills.",
      "Experience consuming REST APIs and handling async flows.",
      "Care for accessibility, performance and detail.",
      "Bonus: TypeScript, testing and design-system experience."
    ],
    skills: ["JavaScript", "React", "TypeScript", "HTML", "CSS", "REST APIs", "Git"]
  },
  {
    id: "devops-intern",
    title: "DevOps Engineer Intern",
    team: "Platform Reliability",
    domain: "tech",
    type: "Internship",
    mode: "Remote",
    location: "Remote (India)",
    stipend: "₹28,000 / month",
    duration: "6 months",
    experience: "0–1 years",
    posted: "3 days ago",
    openings: 2,
    summary: "Automate the path from commit to production and keep our services healthy.",
    responsibilities: [
      "Containerise services with Docker and wire up build pipelines.",
      "Help run and monitor workloads on AWS.",
      "Automate repetitive operations work with scripts.",
      "Respond to alerts and help with incident reviews.",
      "Document runbooks the whole team can follow."
    ],
    requirements: [
      "Comfort with Linux, the shell and Git.",
      "Understanding of containers and basic networking.",
      "Scripting ability in Python or Bash.",
      "Curiosity about cloud infrastructure and reliability.",
      "Final-year student or recent graduate."
    ],
    skills: ["Docker", "AWS", "Python", "Git", "System Design"]
  },

  /* ---------------- Data ---------------- */
  {
    id: "ml-intern",
    title: "Machine Learning Intern",
    team: "AI & Data",
    domain: "data",
    type: "Internship",
    mode: "Hybrid",
    location: "Bengaluru, India",
    stipend: "₹30,000 / month",
    duration: "6 months",
    experience: "0–1 years",
    posted: "4 days ago",
    openings: 2,
    summary: "Train, evaluate and ship machine-learning models that power our screening engine.",
    responsibilities: [
      "Build and evaluate ML models on real recruiting data.",
      "Run experiments in Python with scikit-learn, TensorFlow or PyTorch.",
      "Clean, explore and visualise datasets with pandas and matplotlib.",
      "Document experiments and present findings to the team.",
      "Help move promising models from notebooks into production."
    ],
    requirements: [
      "Strong Python skills and comfort with NumPy / pandas.",
      "Coursework or projects in machine learning or deep learning.",
      "Understanding of core ML concepts — train/test split, overfitting, metrics.",
      "Bonus: experience with NLP or recommendation systems.",
      "Final-year student or recent graduate."
    ],
    skills: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib"
    ]
  },
  {
    id: "data-analyst-intern",
    title: "Data Analyst Intern",
    team: "AI & Data",
    domain: "data",
    type: "Internship",
    mode: "Hybrid",
    location: "Bengaluru, India",
    stipend: "₹22,000 / month",
    duration: "6 months",
    experience: "0–1 years",
    posted: "3 days ago",
    openings: 2,
    summary: "Turn raw hiring data into dashboards and insights the team acts on.",
    responsibilities: [
      "Write SQL to pull and join data from our warehouse.",
      "Build charts and dashboards with matplotlib and seaborn.",
      "Clean and analyse datasets with pandas.",
      "Automate recurring reports.",
      "Present insights that shape hiring decisions."
    ],
    requirements: [
      "Comfort with SQL and spreadsheet tools.",
      "Working knowledge of Python for data analysis.",
      "Basic statistics and data-visualisation skills.",
      "Attention to detail and clear communication.",
      "Final-year student or recent graduate."
    ],
    skills: ["SQL", "Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Data Analysis"]
  },
  {
    id: "data-science-intern",
    title: "Data Science Intern",
    team: "AI & Data",
    domain: "data",
    type: "Internship",
    mode: "Remote",
    location: "Remote (India)",
    stipend: "₹28,000 / month",
    duration: "6 months",
    experience: "0–1 years",
    posted: "1 day ago",
    openings: 2,
    summary: "Go from messy data to a model that a product team can actually use.",
    responsibilities: [
      "Explore and clean real datasets with pandas and NumPy.",
      "Build and validate predictive models with scikit-learn.",
      "Test hypotheses with the right statistical methods.",
      "Visualise findings with matplotlib for non-technical readers.",
      "Write up methods so your work can be reproduced."
    ],
    requirements: [
      "Strong Python and a working grasp of statistics.",
      "Projects using pandas, NumPy and scikit-learn.",
      "Ability to explain results to a non-technical audience.",
      "Curiosity about why a model works, not just that it does.",
      "Final-year student or recent graduate."
    ],
    skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "Statistics", "Matplotlib"]
  },
  {
    id: "business-analyst-intern",
    title: "Business Analyst Intern",
    team: "AI & Data",
    domain: "data",
    type: "Internship",
    mode: "Hybrid",
    location: "Bengaluru, India",
    stipend: "₹22,000 / month",
    duration: "6 months",
    experience: "0–1 years",
    posted: "2 days ago",
    openings: 2,
    summary: "Translate what the business wants into numbers, dashboards and clear requirements.",
    responsibilities: [
      "Query the warehouse with SQL to answer business questions.",
      "Build Power BI dashboards teams check every morning.",
      "Turn vague requests into written, testable requirements.",
      "Track product metrics and flag anything that moves oddly.",
      "Present recommendations to stakeholders."
    ],
    requirements: [
      "Comfort with SQL, spreadsheets and dashboards.",
      "Structured thinking and strong written communication.",
      "An eye for what makes a number trustworthy.",
      "Willingness to ask questions until the problem is clear.",
      "Final-year student or recent graduate."
    ],
    skills: ["SQL", "Excel", "Power BI", "Data Analysis", "Requirements Gathering", "Visualization"]
  },

  /* ---------------- Sales & Marketing ---------------- */
  {
    id: "digital-marketing-intern",
    title: "Digital Marketing Intern",
    team: "Growth Marketing",
    domain: "sales-marketing",
    type: "Internship",
    mode: "Hybrid",
    location: "Mumbai, India",
    stipend: "₹20,000 / month",
    duration: "6 months",
    experience: "0–1 years",
    posted: "2 days ago",
    openings: 3,
    summary: "Own a slice of our funnel — from the first search result to the welcome email.",
    responsibilities: [
      "Plan and publish content across our blog and social channels.",
      "Research keywords and optimise pages for search.",
      "Track campaign performance in Google Analytics and report weekly.",
      "Draft and schedule email campaigns to our candidate list.",
      "Test headlines, landing pages and calls to action."
    ],
    requirements: [
      "Genuine interest in digital marketing and growth.",
      "Clear, persuasive writing in English.",
      "Comfort with spreadsheets and dashboards.",
      "Willingness to test, measure and iterate.",
      "Final-year student or recent graduate."
    ],
    skills: [
      "SEO",
      "Google Analytics",
      "Content Marketing",
      "Social Media Marketing",
      "Copywriting",
      "Email Marketing"
    ]
  },
  {
    id: "performance-marketing-executive",
    title: "Performance Marketing Executive",
    team: "Growth Marketing",
    domain: "sales-marketing",
    type: "Full-time",
    mode: "Hybrid",
    location: "Bengaluru, India",
    stipend: "₹7–12 LPA",
    duration: "Full-time",
    experience: "1–3 years",
    posted: "4 days ago",
    openings: 2,
    summary: "Spend our ad budget like it's your own — and prove it worked.",
    responsibilities: [
      "Run and optimise paid campaigns across Google and Meta.",
      "Write and iterate on ad copy that actually converts.",
      "Design A/B tests and read the results honestly.",
      "Manage spend against a monthly budget and report on CAC.",
      "Work with design to keep creatives fresh."
    ],
    requirements: [
      "1–3 years running paid acquisition campaigns.",
      "Hands-on with Google Ads, Meta Ads Manager and Analytics.",
      "Comfortable with numbers, attribution and spreadsheets.",
      "A bias for testing over opinions.",
      "Strong written communication."
    ],
    skills: ["Google Ads", "Meta Ads", "Google Analytics", "A/B Testing", "Copywriting", "Budget Management"]
  },
  {
    id: "sales-development-rep",
    title: "Sales Development Representative",
    team: "Revenue",
    domain: "sales-marketing",
    type: "Full-time",
    mode: "On-site",
    location: "Gurugram, India",
    stipend: "₹5–8 LPA",
    duration: "Full-time",
    experience: "0–2 years",
    posted: "1 week ago",
    openings: 4,
    summary: "Open the door — find the right companies and start the conversation.",
    responsibilities: [
      "Build targeted prospect lists and research each account.",
      "Make outbound calls and send personalised follow-ups.",
      "Qualify inbound leads and book meetings for account executives.",
      "Keep every touchpoint logged in Salesforce.",
      "Hit a weekly activity target and learn fast from feedback."
    ],
    requirements: [
      "Excellent spoken and written English.",
      "Resilience — most outreach doesn't reply, and that's fine.",
      "Comfort learning a CRM properly rather than half-using it.",
      "0–2 years of experience; internships count.",
      "Curiosity about how businesses buy software."
    ],
    skills: ["Lead Generation", "Cold Calling", "Salesforce", "CRM", "Negotiation", "Communication"]
  },
  {
    id: "social-media-manager",
    title: "Social Media Manager",
    team: "Brand & Content",
    domain: "sales-marketing",
    type: "Full-time",
    mode: "Remote",
    location: "Remote (India)",
    stipend: "₹6–10 LPA",
    duration: "Full-time",
    experience: "2–4 years",
    posted: "3 days ago",
    openings: 1,
    summary: "Give our brand a voice people actually want to follow.",
    responsibilities: [
      "Own the content calendar across LinkedIn, Instagram and X.",
      "Write captions and short-form scripts in our brand voice.",
      "Design quick-turn creatives in Canva.",
      "Reply to comments and DMs as the brand.",
      "Report on reach, engagement and follower growth monthly."
    ],
    requirements: [
      "2–4 years managing social channels for a brand.",
      "Strong copywriting and a good visual eye.",
      "Comfort with analytics and reporting.",
      "Opinions on what works — and evidence to back them.",
      "Able to work independently on a remote team."
    ],
    skills: [
      "Social Media Marketing",
      "Content Creation",
      "Canva",
      "Copywriting",
      "Community Management",
      "Analytics"
    ]
  },

  /* ---------------- Editing & Content ---------------- */
  {
    id: "video-editor",
    title: "Video Editor",
    team: "Creative Studio",
    domain: "editing",
    type: "Full-time",
    mode: "Hybrid",
    location: "Mumbai, India",
    stipend: "₹6–11 LPA",
    duration: "Full-time",
    experience: "1–3 years",
    posted: "5 days ago",
    openings: 2,
    summary: "Turn raw footage into stories that hold attention past the first three seconds.",
    responsibilities: [
      "Cut short-form and long-form video from raw footage.",
      "Add motion graphics and lower thirds in After Effects.",
      "Grade footage for a consistent look across a series.",
      "Work with scriptwriters to sharpen pacing and structure.",
      "Deliver files correctly formatted for each platform."
    ],
    requirements: [
      "1–3 years editing reels, ads or YouTube content.",
      "Strong command of Adobe Premiere Pro and After Effects.",
      "A real sense of pacing, timing and story.",
      "Attention to detail on audio and colour.",
      "A reel we can watch."
    ],
    skills: [
      "Video Editing",
      "Adobe Premiere Pro",
      "After Effects",
      "Motion Graphics",
      "Color Grading",
      "Storytelling"
    ]
  },
  {
    id: "content-writer-editor",
    title: "Content Writer & Editor",
    team: "Brand & Content",
    domain: "editing",
    type: "Full-time",
    mode: "Remote",
    location: "Remote (India)",
    stipend: "₹5–9 LPA",
    duration: "Full-time",
    experience: "1–3 years",
    posted: "1 day ago",
    openings: 2,
    summary: "Write the words that make people trust us before they ever talk to us.",
    responsibilities: [
      "Write blog posts, guides and landing page copy.",
      "Edit drafts from the team for clarity and accuracy.",
      "Research every claim before it goes out.",
      "Optimise copy for search without making it read like a keyword list.",
      "Keep our tone of voice consistent across channels."
    ],
    requirements: [
      "1–3 years writing professionally in English.",
      "A portfolio of published work.",
      "Genuine care for grammar and sentence rhythm.",
      "Comfortable researching unfamiliar topics quickly.",
      "Bonus: experience with SEO and content tools."
    ],
    skills: ["Content Writing", "Copywriting", "SEO", "Proofreading", "Research", "Grammarly"]
  },
  {
    id: "proofreading-intern",
    title: "Proofreading Intern",
    team: "Editorial",
    domain: "editing",
    type: "Internship",
    mode: "Remote",
    location: "Remote (India)",
    stipend: "₹15,000 / month",
    duration: "3 months",
    experience: "0–1 years",
    posted: "6 days ago",
    openings: 2,
    summary: "The last pair of eyes before anything we publish goes live.",
    responsibilities: [
      "Proofread posts, emails and product copy before release.",
      "Catch grammar, spelling and punctuation slips.",
      "Apply our style guide consistently across documents.",
      "Verify names, numbers and links against the source.",
      "Log repeat mistakes so we can fix the process."
    ],
    requirements: [
      "Excellent written English and a sharp eye for detail.",
      "Familiarity with a style guide (AP, Chicago or house style).",
      "Patience for repetitive, careful reading.",
      "Ability to explain a correction kindly.",
      "Final-year student or recent graduate."
    ],
    skills: ["Proofreading", "Grammar", "Style Guides", "Attention to Detail", "Research"]
  },

  /* ---------------- Design ---------------- */
  {
    id: "ui-ux-design-intern",
    title: "UI/UX Design Intern",
    team: "Product Design",
    domain: "design",
    type: "Internship",
    mode: "Hybrid",
    location: "Bengaluru, India",
    stipend: "₹22,000 / month",
    duration: "6 months",
    experience: "0–1 years",
    posted: "2 days ago",
    openings: 2,
    summary: "Design flows that make a complicated hiring process feel effortless.",
    responsibilities: [
      "Sketch and wireframe flows before jumping into pixels.",
      "Build clickable prototypes in Figma to test ideas.",
      "Run short user interviews and summarise what you heard.",
      "Work within our design system instead of reinventing it.",
      "Check contrast, focus states and keyboard navigation."
    ],
    requirements: [
      "A portfolio showing your thinking, not just final screens.",
      "Comfort with Figma and prototyping.",
      "Curiosity about why users get stuck.",
      "Some awareness of accessibility.",
      "Final-year student or recent graduate."
    ],
    skills: ["Figma", "Wireframing", "Prototyping", "User Research", "Design Systems", "Accessibility"]
  },
  {
    id: "graphic-designer",
    title: "Graphic Designer",
    team: "Brand & Content",
    domain: "design",
    type: "Full-time",
    mode: "On-site",
    location: "New Delhi, India",
    stipend: "₹5–9 LPA",
    duration: "Full-time",
    experience: "1–3 years",
    posted: "1 week ago",
    openings: 1,
    summary: "Make our brand instantly recognisable across every surface we show up on.",
    responsibilities: [
      "Design campaign creatives, decks and social assets.",
      "Prepare final artwork ready for print and web.",
      "Keep typography, spacing and colour consistent with the brand.",
      "Adapt one idea across many formats and sizes.",
      "Work to briefs and turn around revisions quickly."
    ],
    requirements: [
      "1–3 years of visual design experience.",
      "Strong Photoshop and Illustrator skills.",
      "A portfolio with a clear point of view.",
      "Comfort taking feedback without losing the idea.",
      "Bonus: illustration or motion skills."
    ],
    skills: ["Photoshop", "Illustrator", "Typography", "Branding", "Layout Design", "Canva"]
  },

  /* ---------------- HR & Operations ---------------- */
  {
    id: "hr-recruiter-intern",
    title: "HR Recruiter Intern",
    team: "People Ops",
    domain: "hr-ops",
    type: "Internship",
    mode: "Hybrid",
    location: "Bengaluru, India",
    stipend: "₹18,000 / month",
    duration: "4 months",
    experience: "0–1 years",
    posted: "3 days ago",
    openings: 3,
    summary: "Find great people, treat them well, and get them to their first day smoothly.",
    responsibilities: [
      "Source candidates on LinkedIn and job boards.",
      "Screen resumes and run first-round phone interviews.",
      "Keep candidate records tidy in our ATS.",
      "Coordinate interview slots with hiring managers.",
      "Help new joiners through their first week."
    ],
    requirements: [
      "Strong written and verbal communication.",
      "Comfort talking to strangers on the phone.",
      "Organised, with good spreadsheet habits.",
      "Discretion with candidate information.",
      "Final-year student or recent graduate."
    ],
    skills: ["Sourcing", "Interviewing", "ATS", "Onboarding", "Communication", "Excel"]
  },
  {
    id: "operations-intern",
    title: "Operations Intern",
    team: "Business Operations",
    domain: "hr-ops",
    type: "Internship",
    mode: "On-site",
    location: "Pune, India",
    stipend: "₹18,000 / month",
    duration: "6 months",
    experience: "0–1 years",
    posted: "4 days ago",
    openings: 2,
    summary: "Keep the machine running — and make it a little better every month.",
    responsibilities: [
      "Track day-to-day operational metrics in spreadsheets.",
      "Map current processes and spot where time is lost.",
      "Propose and pilot small improvements.",
      "Write and maintain process documentation.",
      "Coordinate with vendors and internal teams."
    ],
    requirements: [
      "Highly organised with strong Excel skills.",
      "Clear written communication.",
      "Comfort asking why things are done a certain way.",
      "Able to juggle several tasks without dropping any.",
      "Final-year student or recent graduate."
    ],
    skills: ["Excel", "Project Management", "Process Improvement", "Documentation", "Communication"]
  },

  /* ---------------- Finance ---------------- */
  {
    id: "finance-intern",
    title: "Finance Intern",
    team: "Finance",
    domain: "finance",
    type: "Internship",
    mode: "Hybrid",
    location: "Bengaluru, India",
    stipend: "₹20,000 / month",
    duration: "6 months",
    experience: "0–1 years",
    posted: "5 days ago",
    openings: 2,
    summary: "Build the models and keep the books that tell us how the business is really doing.",
    responsibilities: [
      "Build and maintain financial models in Excel.",
      "Help with monthly bookkeeping and reconciliations.",
      "Analyse spend and flag anything off-plan.",
      "Prepare review-ready summaries for the leadership team.",
      "Check figures twice before they leave your desk."
    ],
    requirements: [
      "Strong Excel skills and comfort with formulas.",
      "Coursework in accounting, finance or economics.",
      "Numerical accuracy and attention to detail.",
      "Comfort handling confidential information.",
      "Final-year student or recent graduate."
    ],
    skills: ["Excel", "Financial Modelling", "Accounting", "Data Analysis", "Attention to Detail"]
  }
];
