type Link = `https://${string}`;
type Asset = `/${string}`;
type Study = { qualification: string; school: string; dates: string };
type Affiliation = { organization: string; role: string; dates: string; contribution: string };
type Project = {
  name: string;
  image: Asset;
  summary: string;
  stack: readonly string[];
  demo: Link | null;
  repository: Link | null;
  reportedResult?: string;
};
type Service = {
  name: string;
  accessibleName: string;
  description: string;
  skills: readonly string[];
};
type Evidence<T> = T & { source: Link };

export type Portfolio = {
  identity: {
    name: string;
    bio: string;
    location: string;
    timezone: string;
    portrait: Asset;
    resume: Asset;
    semester: number | null;
    available: boolean | null;
  };
  contact: { email: string; phone: string; github: Link; linkedin: Link };
  education: readonly Study[];
  coursework: readonly string[];
  skills: Readonly<Record<string, readonly string[]>>;
  campus: string;
  affiliations: readonly Affiliation[];
  projects: readonly Project[];
  archive: readonly Project[];
  services: readonly Service[];
  process: readonly string[];
  faq: readonly { question: string; answer: string }[];
  employment: readonly Evidence<{ employer: string; role: string; dates: string }>[];
  certifications: readonly Evidence<{ name: string; issuer: string }>[];
  testimonials: readonly Evidence<{ author: string; quote: string }>[];
  activity: readonly Evidence<{ date: string; count: number }>[];
  chartRows: readonly Evidence<{ label: string; value: number; unit: string }>[];
};

export const serviceCommercialTerms = { scope: "[TODO]", pricing: "[TODO]", sla: "[TODO]" } as const;

export const portfolio: Portfolio = {
  identity: {
    name: "Hamza Rana",
    bio: "I build full-stack applications with FastAPI and React. My interests include IT infrastructure, AI infrastructure and 3D reconstruction for digital heritage preservation.",
    location: "Multan, Pakistan",
    timezone: "Asia/Karachi",
    portrait: "/profile.jpeg",
    resume: "/resume.pdf",
    // The source lists semester 5 and availability for hire. Reconfirm before publishing.
    semester: null,
    available: null,
  },
  contact: {
    email: "ranahamxa098@gmail.com",
    phone: "+92 329-7846113",
    github: "https://github.com/ranahamza16",
    linkedin: "https://linkedin.com/in/hamza-rana16",
  },
  education: [
    { qualification: "BS Computer Science", school: "FAST NUCES, Peshawar Campus", dates: "2024–2028 (expected)" },
    { qualification: "Intermediate Certificate in Science (I.C.S)", school: "Nishat College of Science, Multan", dates: "September 2022–September 2024" },
    { qualification: "Matriculation", school: "Nishat Boys High School, Multan", dates: "2014–2022" },
  ],
  coursework: ["Data Structures", "Database Systems", "Software Engineering", "Computer Networks"],
  skills: {
    proficient: ["Python", "Java", "C++", "JavaScript", "HTML/CSS"],
    tools: ["FastAPI", "React", "Git", "PostgreSQL", "Redis", "REST APIs", "Linux", "Windows OS"],
    basic: ["AWS"],
    learning: ["Docker"],
  },
  campus: "FAST NUCES",
  affiliations: [
    { organization: "AWS Cloud Club", role: "Co-Lead", dates: "September 2025–June 2026", contribution: "Organized cloud computing workshops and training." },
    { organization: "MLSA Society", role: "General Member", dates: "September 2025–June 2026", contribution: "Contributed to the MEDIA Team." },
    { organization: "NUTECH", role: "Volunteer", dates: "November 2024", contribution: "Received a Certificate of Participation." },
  ],
  projects: [
    {
      name: "LeadMap",
      image: "/leadmap.jpg",
      summary: "LeadMap handles lead research with asynchronous Celery queues, Google Places lookups and configurable scoring.",
      stack: ["Python", "FastAPI", "Celery", "Google Places API", "React", "PostgreSQL"],
      reportedResult: "The original portfolio reports an 80% reduction in manual lead research time for test users.",
      demo: null,
      repository: null,
    },
    {
      name: "EduIG-Pipeline",
      image: "/eduig.jfif",
      summary: "Collects and processes data from public educational Instagram accounts for visualization in a responsive analytics frontend.",
      stack: ["Python", "Web scraping"],
      demo: null,
      repository: null,
    },
  ],
  services: [
    {
      name: "Full-Stack Web Development",
      accessibleName: "Proposed capability: Full-Stack Web Development",
      description: "Full-stack applications using FastAPI and React.",
      skills: ["FastAPI", "React", "JavaScript"],
    },
    {
      name: "Backend APIs & Task Queues",
      accessibleName: "Proposed capability: Backend APIs & Task Queues",
      description: "FastAPI and REST APIs, with asynchronous task queues demonstrated in LeadMap.",
      skills: ["Python", "FastAPI", "REST APIs", "Celery"],
    },
    {
      name: "Data Collection & Visualization",
      accessibleName: "Proposed capability: Data Collection & Visualization",
      description: "Collection and processing of public educational Instagram account data for a responsive analytics frontend.",
      skills: ["Python", "Web scraping", "React"],
    },
    {
      name: "IT Infrastructure",
      accessibleName: "Proposed capability: IT Infrastructure",
      description: "Infrastructure interests spanning Linux and Windows OS.",
      skills: ["Linux", "Windows OS"],
    },
  ],
  process: ["Architecture & Spec", "Rapid Prototype", "Production Hardening", "Handoff & Telemetry"],
  archive: [],
  employment: [],
  certifications: [],
  testimonials: [],
  activity: [],
  chartRows: [],
  faq: [
    { question: "Where are you based?", answer: "I’m based in Multan, Pakistan." },
    { question: "What are you studying?", answer: "I’m studying computer science at FAST NUCES, Peshawar Campus. My coursework includes data structures, database systems, software engineering and computer networks." },
    { question: "What do you use to build web applications?", answer: "I use React for the interface and FastAPI for the backend. My tools also include PostgreSQL and Redis." },
    { question: "What do LeadMap and EduIG-Pipeline do?", answer: "LeadMap looks up places and scores leads using configurable rules. EduIG-Pipeline collects and processes data from public educational Instagram accounts for visualization." },
    { question: "How can I contact you or get your CV?", answer: "You can reach me on LinkedIn or download my CV using the links in my profile." },
  ],
};

export const servicesCopy = {
  eyebrow: "03 / SERVICES",
  heading: "Services",
  thesis: "Proposed capabilities based on the tools and projects described in this portfolio.",
  matrixLabel: "Proposed capabilities",
  skillsLabel: "Verified skills",
};

// Shell copy is independent of the personal record and its verification guards.
export const shell = {
  brand: ".hamza dev",
  skip: "Skip to content",
  navigation: "Primary navigation",
  sections: ["Hero", "Work", "Services", "Systems", "Process", "Profile", "Contact"]
    .map((label, index) => ({
      label,
      id: label.toLowerCase(),
      number: String(index + 1).padStart(2, "0"),
    })),
  markers: { 1: ">_", 2: "::", 15: "λ", 20: "npm", 28: "git", 168: "EOF" } as Record<number, string>,
  menu: "Command menu",
  shortcut: "⌘K",
  close: "Close command menu",
  search: "Search sections and actions…",
  empty: "No results found.",
  clear: "Clear search",
  jumps: "Sections",
  actions: "Quick actions",
  links: "Links",
  cv: "Download CV ↓",
  copy: "Copy email address",
  copying: "Copying…",
  copied: "Email address copied",
  failed: "Copy failed. Select the address or try again.",
  theme: "Toggle Light/Dark theme",
  accent: "Toggle Orchid accent",
  github: "GitHub @" + portfolio.contact.github.split("/").pop(),
  linkedin: "LinkedIn",
};

export const hero = {
  eyebrow: "01 / HERO",
  lead: "I build full-stack web applications with FastAPI and React. I’m also exploring 3D reconstruction to preserve cultural heritage.",
  available: "Available for hire",
  facts: [
    { label: "FastAPI", detail: "Backend APIs" },
    { label: "React", detail: "Frontend development" },
    { label: "IT infrastructure", detail: "Linux and Windows" },
    { label: "3D reconstruction", detail: "Digital heritage" },
  ],
  work: { label: "Explore Work", href: "#work" },
  cv: shell.cv,
  pause: "Pause background",
  resume: "Resume background",
  reduced: "Background paused by your motion settings.",
  fallback: "Background unavailable. Showing static dots.",
  retry: "Retry",
  retryName: "Retry background",
  clockLabel: "Local times by city",
  placeholder: "--:--:--",
  utc: "UTC",
  zones: [
    { label: "Multan", zone: portfolio.identity.timezone },
    { label: "Your time", zone: null },
    { label: "San Francisco", zone: "America/Los_Angeles" },
    { label: "New York", zone: "America/New_York" },
    { label: "London", zone: "Europe/London" },
    { label: "Dubai", zone: "Asia/Dubai" },
  ],
};

export const work = {
  eyebrow: "02 / SELECTED WORK",
  heading: "Selected work",
  thesis: "Projects in lead research and educational data pipelines.",
  featured: "Featured",
  openLeadMap: "Open LeadMap case study",
  openEduIG: "Open EduIG-Pipeline case study",
  closeCaseStudy: "Close case study",
  imageFallback: "Project preview unavailable",
  leadMapAlt: "City street map with several location pins, representing LeadMap.",
  eduigAlt: "Illustration of an Instagram logo with a padlock, representing the EduIG-Pipeline project.",
  stackLabel: "technology stack",
  leadMapPath: "~/leadmap/lead-research.sh",
  leadMapCommand: "$ python lead-research.sh",
  illustrativeWorkflow: "Illustrative workflow",
  terminalLabel: "LeadMap illustrative terminal workflow",
  workflowEmpty: "No workflow steps are available.",
  workflowSteps: [
    { id: "background-tasks", tool: "background_task", running: "Background task queue", done: "Background task queue", detail: "Asynchronous Celery queues" },
    { id: "places-lookup", tool: "places_lookup", running: "Google Places lookup", done: "Google Places lookup", detail: "Google Places API" },
    { id: "configurable-scoring", tool: "scoring", running: "Configurable scoring", done: "Configurable scoring", detail: "Configurable scoring" },
  ],
  eduigStages: [
    { title: "Collection", detail: "Collects data from public educational Instagram accounts." },
    { title: "Processing", detail: "Processes collected data for visualization." },
    { title: "Visualization", detail: "Presents data in a responsive analytics frontend." },
  ],
  archive: {
    heading: "Throw Deck",
    label: "Project archive",
    previous: "Previous project",
    next: "Next project",
    position: "of",
    stack: "Stack",
    empty: "No archived projects.",
  },
  states: {
    loadingImage: "Loading project preview",
    close: "Close",
    workflowError: "This illustrative step could not be shown.",
    workflowLoading: "Illustrative step in progress",
    workflowErrorLabel: "Illustrative step unavailable",
  },
};

export const systems = {
  eyebrow: "04 / SYSTEMS & RESEARCH",
  heading: "Systems & architecture",
  abstract: "LeadMap queues research tasks and scores the results. EduIG-Pipeline turns public account data into visualizations. Follow each step to see how the data moves.",
  inspect: "Select a step to inspect it. Enter pins it. Escape clears it.",
  pinned: "Pinned",
  lead: {
    title: portfolio.projects[0].name,
    steps: [
      { id: "api", title: "FastAPI", detail: "The API receives a lead research request." },
      { id: "tasks", title: "Celery tasks", detail: "Celery queues the research work for background processing." },
      { id: "places", title: "Google Places lookup", detail: "The lookup retrieves place information for the search." },
      { id: "score", title: "Configurable scoring", detail: "Scoring rules determine how the leads rank." },
    ],
  },
  edu: {
    title: portfolio.projects[1].name,
    steps: work.eduigStages.map(stage => ({ ...stage, id: stage.title.toLowerCase() })),
  },
  figure: {
    title: "Fig. 1",
    bar: "Values by label",
    spark: "Values in sequence",
    columns: ["Label", "Value", "Unit"],
    loading: "Loading chart",
    failed: "Chart unavailable. The data is shown below.",
    retry: "Retry chart",
  },
};

export const engineering = {
  eyebrow: "05 / ENGINEERING PROCESS",
  heading: "Engineering process",
  thesis: "Here’s how I’d take a project from an initial question to a working handoff.",
  tabs: "Proposed engineering stages",
  handoff: "Handoff",
  stages: [
    {
      label: "Spec",
      explanation: "I’d start with a user task, map the data it needs and agree on what a successful result looks like.",
      handoff: "A system sketch and acceptance criteria for the first prototype.",
    },
    {
      label: "Build",
      explanation: "I’d connect one interface to the API and test the complete task with sample data.",
      handoff: "A working prototype and a list of assumptions to check.",
    },
    {
      label: "Deploy",
      explanation: "I’d check how the system handles invalid input and interrupted requests, then rehearse a release and rollback.",
      handoff: "A release checklist with configuration and recovery steps.",
    },
    {
      label: "Monitor",
      explanation: "I’d identify which errors to log and walk through how to trace a failed request.",
      handoff: "An operations guide covering what to watch and how to investigate failures.",
    },
  ],
};

export const profile = {
  eyebrow: "06 / PROFILE",
  heading: portfolio.identity.name,
  thesis: "Computer science student based in " + portfolio.identity.location + ".",
  portrait: "Portrait of " + portfolio.identity.name,
  education: "Education",
  skills: "Skills",
  tiers: { proficient: "Proficient", tools: "Tools", basic: "Basic", learning: "Learning" },
  links: "CV and profiles",
  github: "GitHub",
  linkedin: "LinkedIn",
  campus: "Campus affiliations",
  faq: "Frequently asked questions",
};

export const activityTitle = "90-day activity";

const mail = { label: portfolio.contact.email, href: "mailto:" + portfolio.contact.email };
const channels = [
  { label: portfolio.contact.phone, href: "tel:" + portfolio.contact.phone.replace(/[^+0-9]/g, "") },
  { label: profile.github, href: portfolio.contact.github },
  { label: profile.linkedin, href: portfolio.contact.linkedin },
];

export const contact = {
  eyebrow: "07 / CONTACT",
  heading: "Get in touch",
  thesis: "Have a question about a project? Send me an email or connect on LinkedIn.",
  hello: "Say hello",
  mail,
  channels,
  copy: "Copy address",
  pending: "Copying…",
  copied: "Copied ✓",
  retry: "Retry copy",
  manual: "Select the email address and press ⌘C or Ctrl+C, or long-press it and choose Copy.",
  sitemap: "Sitemap",
  groups: [
    { title: "Navigate", links: shell.sections.map(({ label, id }) => ({ label, href: "#" + id })) },
    { title: "Projects", links: portfolio.projects.map(({ name }) => ({ label: name, href: "#work" })) },
    { title: "Capabilities", links: portfolio.services.map(({ name }) => ({ label: name, href: "#services" })) },
    { title: "Connect", links: [mail, ...channels, { label: shell.cv, href: portfolio.identity.resume }] },
  ],
};
