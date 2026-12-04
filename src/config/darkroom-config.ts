// Single centralized configuration file for the Darkroom 3D Portfolio.
// Update personal details, projects, skills, certifications, or social links here.

export interface DarkroomProject {
  id: string;
  num: string;
  title: string;
  shortTitle: string;
  category: string;
  client: string;
  company: string;
  period: string;
  role: string;
  summary: string;
  highlights: string[];
  tags: string[];
  image: string;
  accentColor: string;
}

export interface DarkroomSkill {
  id: string;
  label: string;
  percent: number;
  tools: string;
  filmCode: string;
}

export interface DarkroomCertificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  code: string;
  image: string;
  verifyUrl?: string;
}

export interface DarkroomExperience {
  company: string;
  role: string;
  period: string;
  projectPeriod?: string;
  location: string;
  logo: string;
  clientLogo?: string;
  client?: string;
  projectsLabel?: string;
  award?: string;
  awardImage?: string;
  summary: string;
  responsibilities: string[];
  stack: string[];
}

export const darkroomConfig = {
  brand: {
    topLeftName: "VENKATESH",
    fullName: "Garaga Venkatesh",
    darkroomTitle: "THE DARKROOM — A 3D PORTFOLIO",
    role: "FULL STACK DEVELOPER + CLOUD ENGINEER",
    tagline: "Where scalable systems develop out of the dark.",
    subTagline: "6+ years crafting Python (Django, FastAPI), Laravel, React.js, MySQL & Kafka architectures.",
    portraitImage: "/darkroom/portrait.jpg",
    turntableVideo: "/darkroom/turntable-360.mp4",
    resumePdf: "/Venkatesh_Garaga_Resume.pdf",
  },

  scenes: {
    light: {
      image: "/darkroom/scene-01-light.png",
      lampHint: "Click the red bulb or scroll to ignite the darkroom",
    },
    developing: {
      image: "/darkroom/scene-02-developing.png",
      statementLine1: "Every project starts as a blank sheet.",
      statementLine2: "Then I develop it, layer by layer.",
    },
    projects: {
      image: "/darkroom/scene-03-projects.png",
      heading: "PRINTS ON THE LINE",
      subheading: "Three flagship production systems — hover in 3D, flip any wet print, or click to inspect.",
    },
    about: {
      image: "/darkroom/scene-04-about.png",
      pinnedNotes: [
        "01 // 2018 · B.Tech EEE — Sri Prakash College of Engineering (JNTUK).",
        "02 // Sep 2020 – Sep 2021 · Arowana Software Solutions (Visakhapatnam).",
        "03 // Dec 2021 – Oct 2024 · Tulasi Technologies Pvt. Ltd. (Bangalore).",
        "04 // Nov 2024 – Present · MicroGenesis TechSoft (ADA Defense) + H1 2025-26 Award Trophy.",
      ],
      storyTitle: "THE STORY SO FAR",
      bio: "Full Stack Developer with 6 years of experience architecting scalable web applications using Python (Django, FastAPI), Laravel, React.js, MySQL, and Apache Kafka. Proficient in building event-driven RESTful APIs, optimizing database performance, automating E2E testing with Playwright & Postman, and cloud-native deployments with AWS (IAM), Docker & Kubernetes.",
      interests: ["Coding", "Travel", "Coffee", "Music", "Photography"],
      stats: [
        { value: 6, suffix: "+", label: "Years experience" },
        { value: 7, suffix: "+", label: "Enterprise systems" },
        { value: 7, suffix: "", label: "Awards & Certs" },
      ],
    },
    skills: {
      image: "/darkroom/scene-05-skills.png",
      heading: "TOOLS I DEVELOP IDEAS WITH",
      subLabel: "MY TECHNICAL FILM STRIPS",
    },
    contact: {
      image: "/darkroom/scene-06-contact.png",
      eyebrow: "LET'S CAPTURE THE NEXT ONE",
      title: "CONTACT",
      subtitle: "Available for Senior / Lead Full Stack roles · 1 Month Notice Period · Bangalore & Remote",
    },
  },

  featuredProject: {
    id: "pms-ada",
    num: "01",
    title: "PMS — PROJECT MANAGEMENT SYSTEM",
    shortTitle: "ADA DEFENSE PMS",
    category: "DEFENSE & AEROSPACE ENTERPRISE",
    client: "Aeronautical Development Agency (ADA)",
    company: "MicroGenesis TechSoft Pvt. Ltd.",
    period: "Nov 2024 – Sep 2026 / Present",
    role: "Software Engineer",
    summary:
      "Web-based Project Management and Reporting System engineered for Aeronautical Development Agency (ADA) using Python, Django, DRF, FastAPI, React.js, and MySQL, integrated with Apache Kafka for real-time event-driven notifications. Covers requirement management, task creation, ticket assignment, executive analytics dashboards, Playwright & Postman automated QA, and Docker + Kubernetes orchestration.",
    highlights: [
      "Architected scalable backend modules & secure RESTful APIs using Python, Django, DRF & FastAPI alongside Apache Kafka workflows.",
      "Designed and optimized MySQL database schemas and Django ORM models for real-time reporting and complex data queries.",
      "Developed interactive requirement tracking, ticket management, task assignment & executive analytics dashboards in React.js.",
      "Automated E2E & API testing with Playwright and Postman while managing containerized deployments via Docker, Kubernetes & Git.",
    ],
    tags: ["Python 3.12", "Django & DRF", "FastAPI", "React.js", "Apache Kafka", "Docker & K8s", "Playwright"],
    image: "/darkroom/projects/pms-mockup.png",
    accentColor: "#ef4444",
  } satisfies DarkroomProject,

  clippedProjects: [
    {
      id: "pms-print",
      num: "01",
      title: "ADA PROJECT MANAGEMENT (PMS)",
      shortTitle: "PMS // ADA DEFENSE",
      category: "AEROSPACE & DEFENSE PLATFORM",
      client: "Aeronautical Development Agency (ADA)",
      company: "MicroGenesis TechSoft Pvt. Ltd.",
      period: "Nov 2024 – Sep 2026",
      role: "Software Engineer",
      summary:
        "Real-time defense project reporting and ticket assignment system built with Python, Django, DRF, FastAPI, Apache Kafka, React.js, MySQL, Playwright, Docker & Kubernetes.",
      highlights: [
        "Requirement management, task creation, ticket assignment & live progress dashboards.",
        "Apache Kafka event-driven notifications + optimized MySQL schemas & ORM queries.",
        "Automated E2E Playwright & Postman testing + Docker & Kubernetes container orchestration.",
      ],
      tags: ["Python", "FastAPI", "React.js", "Kafka", "Kubernetes"],
      image: "/darkroom/projects/pms-mockup.png",
      accentColor: "#38bdf8",
    },
    {
      id: "sbl-erp",
      num: "02",
      title: "SRI BHAGYA LAKSHMI ENTERPRISES ERP",
      shortTitle: "SBL ENTERPRISE ERP",
      category: "PRODUCTION, FLEET & ACCOUNTING",
      client: "Sri Bhagya Lakshmi Enterprises (SBL)",
      company: "Tulasi Technologies Pvt. Ltd.",
      period: "Dec 2021 – Oct 2024",
      role: "Software Engineer",
      summary:
        "Scalable enterprise web application automating end-to-end production, vehicle management, sales, purchases, inventory, and financial accounting with MySQL TCL & AWS (IAM).",
      highlights: [
        "Automated production, vehicle logistics, purchasing, sales & accounting workflows via DRF & FastAPI.",
        "Optimized MySQL databases with TCL transactions & master-replica replication for zero financial mismatch.",
        "Automated Playwright & Postman QA; deployed containerized services on AWS (IAM) via Docker & Kubernetes.",
      ],
      tags: ["Django", "FastAPI", "MySQL TCL", "AWS IAM", "Docker"],
      image: "/darkroom/projects/sbl-mockup.png",
      accentColor: "#f59e0b",
    },
    {
      id: "poultry-erp",
      num: "03",
      title: "POULTRY ERP SYSTEM",
      shortTitle: "GLOBAL POULTRY ERP",
      category: "HATCHERY & SUPPLY CHAIN SUITE",
      client: "Godrej Foods & Central Poultry Malawi",
      company: "Tulasi Technologies Pvt. Ltd.",
      period: "Dec 2021 – Oct 2024",
      role: "Software Engineer",
      summary:
        "Comprehensive agri-industrial ERP managing hatchery batches, egg incubation, feed analytics, invoicing, accounting, and vehicle logistics with Kafka & Apache server CI/CD.",
      highlights: [
        "End-to-end modules for hatchery management, sales, purchasing, inventory, accounting, invoicing & fleet logistics.",
        "Event-driven Apache Kafka streaming + responsive React.js live reporting & P&L dashboards.",
        "Deployed containerized services on AWS (IAM) using Docker, Kubernetes, Apache & CI/CD workflows.",
      ],
      tags: ["Python", "DRF", "React.js", "Kafka", "Apache / AWS"],
      image: "/darkroom/projects/poultry-mockup.png",
      accentColor: "#10b981",
    },
  ] satisfies DarkroomProject[],

  archiveProjects: [
    {
      id: "vcs-ai",
      num: "04",
      title: "VCS — AIR-GAPPED AI VIDEO CONFERENCING",
      shortTitle: "VCS // OFFLINE AI",
      category: "AIR-GAPPED DEFENSE COMMUNICATION",
      client: "Aeronautical Development Agency (ADA)",
      company: "MicroGenesis TechSoft",
      period: "2025",
      role: "Software Engineer",
      summary:
        "Offline Jitsi WebRTC video conferencing with automated AI speech-to-text Minutes of Meeting (MoM) inside an isolated defense intranet.",
      highlights: [
        "Zero external internet dependency — runs fully inside ADA air-gapped networks.",
        "Automatic AI audio transcript extraction and encrypted MySQL MoM archival.",
      ],
      tags: ["Python", "Django", "Jitsi", "Offline AI", "React.js"],
      image: "/darkroom/projects/pms-mockup.png",
      accentColor: "#a855f7",
    },
    {
      id: "cartel",
      num: "05",
      title: "CARTEL MULTI-MODULE E-COMMERCE",
      shortTitle: "CARTEL // E-COMMERCE",
      category: "RETAIL & DELIVERY API",
      client: "Cartel Software",
      company: "Arowana Software Solutions",
      period: "Mar 2021 – Sep 2021",
      role: "Junior Software Developer",
      summary:
        "Full-stack e-commerce platform supporting groceries, apparel, Razorpay verified checkouts, SMS alerts, and companion Android mobile APIs.",
      highlights: [
        "Integrated Razorpay signature verification, live parcel tracking, and SMS dispatch alerts.",
        "Engineered RESTful API endpoints serving both responsive web UI and Android apps.",
      ],
      tags: ["Python", "Django", "Razorpay", "HTML5/CSS3", "MySQL"],
      image: "/darkroom/projects/sbl-mockup.png",
      accentColor: "#ec4899",
    },
    {
      id: "catholica",
      num: "06",
      title: "CATHOLICA KALYANAVEDHIKA",
      shortTitle: "CATHOLICA // PORTAL",
      category: "COMMUNITY & RBAC PLATFORM",
      client: "Catholica",
      company: "Arowana Software Solutions",
      period: "Oct 2020 – Mar 2021",
      role: "Junior Software Developer",
      summary:
        "Matrimonial matchmaking and subscription web application with granular Role-Based Access Control (RBAC) and encrypted MySQL profile storage.",
      highlights: [
        "Granular RBAC permissions controlling profile visibility and tiered paid memberships.",
        "Multi-parameter MySQL query optimization across demographics and geography.",
      ],
      tags: ["Python", "Django", "RBAC", "JavaScript", "MySQL"],
      image: "/darkroom/projects/poultry-mockup.png",
      accentColor: "#6366f1",
    },
  ] satisfies DarkroomProject[],

  skills: [
    {
      id: "languages-frameworks",
      label: "LANGUAGES & BACKEND FRAMEWORKS",
      percent: 96,
      tools: "Python 3.12 · JavaScript · PHP · Django · DRF · FastAPI · Laravel · Pip",
      filmCode: "ILFORD HP5 · 400",
    },
    {
      id: "frontend-ui",
      label: "UI TECHNOLOGIES & FRONTEND",
      percent: 93,
      tools: "React.js · HTML5 · CSS3 · JavaScript (ES6+) · Tailwind CSS · Analytics Dashboards",
      filmCode: "KODAK TRI-X · 400",
    },
    {
      id: "database-streaming",
      label: "DATABASE, CLOUD & STREAMING",
      percent: 91,
      tools: "MySQL · Apache Kafka · AWS (IAM) · DB Replication · TCL Transactions · Apache HTTP",
      filmCode: "CINE-STILL · 800T",
    },
    {
      id: "devops-qa",
      label: "DEVOPS, QA & VERSION CONTROL",
      percent: 90,
      tools: "Docker · Kubernetes · Playwright (E2E) · Postman · Git · Bitbucket · Jira · CI/CD",
      filmCode: "PORTRA · 800",
    },
    {
      id: "ai-ides",
      label: "AI HELPERS & MODERN IDEs",
      percent: 89,
      tools: "Gemini · ChatGPT · Claude · Kimi · VSCode · PyCharm · Antigravity · Claude Code",
      filmCode: "EKTAR · 100",
    },
  ] satisfies DarkroomSkill[],

  experience: [
    {
      company: "MicroGenesis TechSoft Pvt. Ltd.",
      role: "Software Engineer",
      period: "Nov 2024 – Present",
      projectPeriod: "Nov 2024 – Sep 2026 (PMS)",
      location: "Bangalore, India",
      logo: "/logos/microgenesis.png",
      clientLogo: "/logos/ada-defense.png",
      client: "Aeronautical Development Agency (ADA)",
      projectsLabel: "Project Management System (PMS) & VCS",
      award: "Outstanding Performance Award (H1 2025-26) by MD Manoj Tharian",
      awardImage: "/certificates/outstand.jpg",
      summary:
        "Architected scalable Project Management & Reporting Systems (PMS) and air-gapped solutions for ADA within an Agile environment.",
      responsibilities: [
        "Architected scalable backend modules & RESTful APIs using Python, Django, DRF & FastAPI alongside event-driven Apache Kafka workflows.",
        "Designed and optimized MySQL database schemas & Django ORM models to power real-time reporting and complex data queries.",
        "Developed interactive ticket management, task assignment & analytics dashboard modules integrated with React.js.",
        "Automated end-to-end & API testing with Playwright and Postman while managing containerized deployments using Docker, Kubernetes & Git.",
      ],
      stack: ["Python 3.12", "Django", "DRF", "FastAPI", "React.js", "Kafka", "MySQL", "Playwright", "Docker", "Kubernetes"],
    },
    {
      company: "Tulasi Technologies Pvt. Ltd.",
      role: "Software Engineer",
      period: "Dec 2021 – Oct 2024",
      location: "Bangalore, India",
      logo: "/logos/tulasi.png",
      client: "Sri Bhagya Lakshmi Enterprises, Godrej Foods & Central Poultry",
      projectsLabel: "Sri Bhagya Lakshmi Enterprises ERP & Poultry ERP System",
      summary:
        "Engineered scalable enterprise business automation & commercial Poultry ERP platforms across hatchery, sales, purchasing, inventory, accounting, invoicing & fleet logistics.",
      responsibilities: [
        "Collaborated with clients & cross-functional Agile teams to architect scalable backend services using Python, Django, DRF & FastAPI.",
        "Developed secure RESTful APIs, real-time Apache Kafka event streaming, and responsive React.js frontends across hatchery, inventory, accounting, invoicing & fleet modules.",
        "Automated E2E, functional & API testing using Playwright and Postman to validate financial & business logic quality.",
        "Managed cloud deployment, CI/CD workflows & server maintenance on AWS (IAM) using Docker, Kubernetes, Apache & Git.",
      ],
      stack: ["Python", "Django", "DRF", "FastAPI", "React.js", "Kafka", "MySQL TCL", "AWS (IAM)", "Docker", "Kubernetes", "Apache", "Playwright", "Postman"],
    },
    {
      company: "Arowana Software Solutions Pvt. Ltd.",
      role: "Junior Software Developer",
      period: "Sep 2020 – Sep 2021",
      location: "Visakhapatnam, India",
      logo: "/logos/arowana.png",
      client: "Cartel E-Commerce & Catholica Kalyanavedhika",
      projectsLabel: "Cartel E-Commerce & Catholica Matrimony",
      summary:
        "Developed web applications, RESTful APIs, payment integrations (Razorpay), RBAC user controls, and optimized relational MySQL queries.",
      responsibilities: [
        "Built maintainable Python & Django backend RESTful APIs serving consumer web portals and companion Android apps.",
        "Created intuitive responsive UI modules using HTML5, CSS3, and modern JavaScript.",
        "Integrated Razorpay payment gateway, SMS order alerts, and Role-Based Access Control (RBAC).",
        "Optimized MySQL queries and participated in daily Agile sprints, defect triage & Git branching workflows.",
      ],
      stack: ["Python", "Django", "HTML5", "CSS3", "JavaScript", "MySQL", "Razorpay", "Git"],
    },
  ] satisfies DarkroomExperience[],

  education: [
    {
      degree: "B.Tech in Electrical and Electronics Engineering",
      institution: "Sri Prakash College of Engineering (JNTUK)",
      year: "2018",
      detail: "Four-year undergraduate engineering degree focused on systems engineering, digital logic, and computational problem solving.",
    },
    {
      degree: "Intermediate (MPC)",
      institution: "Government Junior College",
      year: "2014",
      detail: "Higher secondary certification in Mathematics, Physics & Chemistry.",
    },
  ],

  certifications: [
    {
      id: "microgenesis-outstanding",
      title: "Outstanding Performance Award (H1 2025-26)",
      issuer: "MicroGenesis TechSoft · MD Manoj Tharian",
      date: "H1 2025-26",
      code: "Rewards & Recognition Crystal Trophy",
      image: "/certificates/outstand.jpg",
    },
    {
      id: "skill-india-web-dev",
      title: "Web Developer (SSC/Q0503) — Skill Competency",
      issuer: "Skill India · Govt of India & Centurion University",
      date: "April 16, 2021",
      code: "CUDDUGKY32101188116",
      image: "/certificates/skill-india-web-developer.jpg",
    },
    {
      id: "udemy-coding-ai",
      title: "Coding With AI — Planning To Production",
      issuer: "Udemy (Brad Traversy · 16.5 hrs)",
      date: "Aug 13, 2026",
      code: "UC-839d6d29-2dd0-41a0-a73d-7689b72e36fb",
      image: "/certificates/udemy-coding-with-ai.png",
      verifyUrl: "https://ude.my/UC-839d6d29-2dd0-41a0-a73d-7689b72e36fb",
    },
    {
      id: "google-cloud-genai",
      title: "Introduction to Generative AI",
      issuer: "Google Cloud & Simplilearn SkillUp",
      date: "Oct 29, 2026",
      code: "10964161",
      image: "/certificates/google-cloud-simplilearn-generative-ai.jpg",
    },
    {
      id: "jio-ai-classroom",
      title: "AI Classroom Foundation Course",
      issuer: "JioPC & Jio Institute",
      date: "October 2026",
      code: "kK8gYpVKi170",
      image: "/certificates/jiopc-ai-classroom.jpg",
    },
    {
      id: "simplilearn-genai",
      title: "Generative AI for Beginners",
      issuer: "Simplilearn SkillUp",
      date: "Oct 30, 2026",
      code: "10968867",
      image: "/certificates/simplilearn-generative-ai-beginners.jpg",
    },
    {
      id: "be10x-claude",
      title: "AI Tools & Claude Workshop",
      issuer: "be10x Verified",
      date: "Oct 31, 2026",
      code: "Verified Workshop",
      image: "/certificates/be10x-ai-tools-claude.jpg",
    },
  ] satisfies DarkroomCertificate[],

  contact: {
    email: "venkateshgaraga5g@gmail.com",
    phone: "+91-9490661434",
    telUrl: "tel:+919490661434",
    whatsappUrl: "https://wa.me/919490661434",
    linkedinUrl: "https://www.linkedin.com/in/venkatesh-garaga-89a561199",
    linkedinHandle: "venkatesh-garaga-89a561199",
    githubUrl: "https://github.com/venkeynaidu",
    githubHandle: "github.com/venkeynaidu",
    gmailComposeUrl:
      "https://mail.google.com/mail/?view=cm&fs=1&to=venkateshgaraga5g@gmail.com&su=Portfolio%20Inquiry%20-%20Garaga%20Venkatesh",
    channels: [
      {
        id: "gmail",
        label: "Gmail",
        handle: "venkateshgaraga5g@gmail.com",
        href: "https://mail.google.com/mail/?view=cm&fs=1&to=venkateshgaraga5g@gmail.com&su=Portfolio%20Inquiry",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "in/venkatesh-garaga-89a561199",
        href: "https://www.linkedin.com/in/venkatesh-garaga-89a561199",
      },
      {
        id: "github",
        label: "GitHub",
        handle: "github.com/venkeynaidu",
        href: "https://github.com/venkeynaidu",
      },
      {
        id: "whatsapp",
        label: "WhatsApp",
        handle: "+91-9490661434",
        href: "https://wa.me/919490661434",
      },
      {
        id: "call",
        label: "Call",
        handle: "+91-9490661434",
        href: "tel:+919490661434",
      },
    ],
  },
};
