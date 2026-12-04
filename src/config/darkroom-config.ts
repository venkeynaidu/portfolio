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
  location: string;
  logo: string;
  clientLogo?: string;
  client?: string;
  award?: string;
  awardImage?: string;
  summary: string;
  stack: string[];
}

export const darkroomConfig = {
  brand: {
    topLeftName: "VENKATESH",
    fullName: "Garaga Venkatesh",
    darkroomTitle: "THE DARKROOM — A 3D PORTFOLIO",
    role: "FULL STACK DEVELOPER + CLOUD ENGINEER",
    tagline: "Where scalable systems develop out of the dark.",
    subTagline: "6+ years crafting Python, Django, FastAPI, React.js & Kafka architectures.",
    portraitImage: "/darkroom/portrait.jpg",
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
      subheading: "Three flagship production systems — click any wet print to inspect architecture & code.",
    },
    about: {
      image: "/darkroom/scene-04-about.png",
      pinnedNotes: [
        "01 // 2018 · B.Tech EEE (JNTUK) — Where hardware logic met software systems.",
        "02 // 2020 · Arowana Solutions — Shipped e-commerce & matchmaking portals.",
        "03 // 2021 · Tulasi Technologies — Scaled industrial ERPs for Godrej & SBL.",
        "04 // 2024–Present · MicroGenesis (ADA Defense) — Honored with H1 2025-26 Outstanding Performance Trophy.",
      ],
      storyTitle: "THE STORY SO FAR",
      bio: "I'm a Full Stack Developer who thinks like a darkroom printer: every complex architecture begins in silence as raw requirements, and I develop it layer by layer—across Python APIs, Kafka streams, React dashboards, and Kubernetes clusters—until it is sharp, resilient, and production-ready.",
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
    period: "Nov 2024 – Present",
    role: "Software Engineer",
    summary:
      "Comprehensive web-based Project Management & Reporting System engineered for Aeronautical Development Agency (ADA). Features secure RESTful APIs, real-time Apache Kafka ticket notifications, interactive React.js executive dashboards, optimized MySQL/ORM queries, 100% Playwright automated QA, and Docker + Kubernetes orchestration.",
    highlights: [
      "Architected Python, Django REST Framework & FastAPI microservices handling high-concurrency defense workflows.",
      "Integrated Apache Kafka event pipelines for instant real-time ticket assignments and departmental alerts.",
      "Designed interactive React.js analytics dashboards auditing sprint milestones, requirements, and team velocity.",
      "Automated end-to-end & API test suites with Playwright and Postman; deployed via Docker & Kubernetes.",
    ],
    tags: ["Python 3.12", "Django & DRF", "FastAPI", "React.js", "Apache Kafka", "Docker & K8s"],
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
      company: "MicroGenesis TechSoft",
      period: "Nov 2024 – Present",
      role: "Software Engineer",
      summary:
        "Real-time defense project reporting and ticket management architecture powered by Django, FastAPI, Apache Kafka, React.js, MySQL, Playwright, and Kubernetes.",
      highlights: [
        "Requirement tracking, task creation, and multi-team ticket routing with sub-40ms API latency.",
        "Real-time Apache Kafka notification streams keeping defense engineering teams synchronized.",
        "100% Playwright E2E and Postman regression coverage prior to containerized Kubernetes release.",
      ],
      tags: ["Python", "FastAPI", "React.js", "Kafka", "Kubernetes"],
      image: "/darkroom/projects/pms-mockup.png",
      accentColor: "#38bdf8",
    },
    {
      id: "sbl-erp",
      num: "02",
      title: "SBL FOOD & BEVERAGE ERP",
      shortTitle: "SBL ENTERPRISE ERP",
      category: "INDUSTRIAL DISTRIBUTION & FLEET",
      client: "Sri Bhagya Lakshmi Enterprises (SBL)",
      company: "Tulasi Technologies Pvt. Ltd.",
      period: "Apr 2023 – Oct 2024",
      role: "Software Engineer",
      summary:
        "End-to-end distribution, vehicle fleet logistics, inventory, and financial accounting ERP with strict MySQL TCL transactions and multi-server database replication.",
      highlights: [
        "Automated production, vehicle dispatch logistics, purchasing, sales, and accounting workflows.",
        "Implemented MySQL TCL (COMMIT/ROLLBACK) integrity and master-replica DB sync across facilities.",
        "Deployed containerized services on AWS (IAM) via Docker & Kubernetes with Kafka live events.",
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
      category: "COMMERCIAL AGRI-TECH SUITE",
      client: "Godrej Foods & Central Poultry Malawi",
      company: "Tulasi Technologies Pvt. Ltd.",
      period: "Dec 2021 – Apr 2023",
      role: "Software Engineer",
      summary:
        "Full-lifecycle agri-industrial ERP managing egg incubation, hatchery batches, feed conversion analytics, invoicing, and fleet distribution across commercial conglomerates.",
      highlights: [
        "End-to-end operational lifecycle tracking from hatchery incubation to retail sales & financial ledgers.",
        "React.js executive P&L analytics and cost forecasting dashboards linked to Kafka stock updates.",
        "Automated Playwright E2E QA and high-availability AWS cloud infrastructure.",
      ],
      tags: ["Python", "DRF", "React.js", "Apache Kafka", "AWS"],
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
      id: "backend",
      label: "BACKEND & APIs",
      percent: 96,
      tools: "Python 3.12 · Django & DRF · FastAPI · PHP · Laravel · RESTful Architecture",
      filmCode: "ILFORD HP5 · 400",
    },
    {
      id: "frontend",
      label: "FRONTEND & UI",
      percent: 93,
      tools: "React.js · JavaScript (ES6+) · TypeScript · HTML5 · CSS3 · Tailwind CSS",
      filmCode: "KODAK TRI-X · 400",
    },
    {
      id: "streaming",
      label: "DATA & EVENT STREAMING",
      percent: 91,
      tools: "MySQL Schema & TCL · DB Replication · Apache Kafka · ORM Tuning",
      filmCode: "CINE-STILL · 800T",
    },
    {
      id: "cloud-qa",
      label: "CLOUD, DEVOPS & QA",
      percent: 89,
      tools: "AWS (IAM) · Docker · Kubernetes · Playwright E2E · Postman · Git & Bitbucket",
      filmCode: "PORTRA · 800",
    },
    {
      id: "ai-tooling",
      label: "AI WORKFLOWS & IDEs",
      percent: 88,
      tools: "Claude · Gemini · ChatGPT · Kimi · Antigravity · VSCode · PyCharm · Jira",
      filmCode: "EKTAR · 100",
    },
  ] satisfies DarkroomSkill[],

  experience: [
    {
      company: "MicroGenesis TechSoft Pvt. Ltd.",
      role: "Software Engineer",
      period: "Nov 2024 – Present",
      location: "Bangalore, India",
      logo: "/logos/microgenesis.png",
      clientLogo: "/logos/ada-defense.png",
      client: "Aeronautical Development Agency (ADA)",
      award: "Outstanding Performance Award (H1 2025-26) by MD Manoj Tharian",
      awardImage: "/certificates/outstand.jpg",
      summary:
        "Developing mission-critical Project Management (PMS) & air-gapped AI systems for ADA using Python, Django, DRF, FastAPI, React.js, Apache Kafka, MySQL, Playwright, Docker & Kubernetes.",
      stack: ["Python 3.12", "Django", "FastAPI", "React.js", "Kafka", "Playwright", "K8s"],
    },
    {
      company: "Tulasi Technologies Pvt. Ltd.",
      role: "Software Engineer",
      period: "Dec 2021 – Oct 2024",
      location: "Bangalore, India",
      logo: "/logos/tulasi.png",
      client: "Godrej Foods, Central Poultry & Sri Bhagya Lakshmi Enterprises",
      summary:
        "Architected scalable enterprise ERPs for industrial food logistics and commercial poultry hatcheries integrating Kafka event streaming, MySQL replication, React dashboards, Playwright QA, and AWS (IAM) Docker deployments.",
      stack: ["Python", "Django", "FastAPI", "React.js", "Kafka", "MySQL TCL", "AWS IAM"],
    },
    {
      company: "Arowana Software Solutions Pvt. Ltd.",
      role: "Junior Software Developer",
      period: "Sep 2020 – Sep 2021",
      location: "Visakhapatnam, India",
      logo: "/logos/arowana.png",
      client: "Cartel & Catholica Kalyanavedhika",
      summary:
        "Built foundational Python & Django RESTful backends, responsive HTML5/CSS3/JS interfaces, Razorpay payment integrations, RBAC security, and optimized MySQL queries.",
      stack: ["Python", "Django", "HTML5", "CSS3", "JavaScript", "MySQL", "Git"],
    },
  ] satisfies DarkroomExperience[],

  education: [
    {
      degree: "B.Tech in Electrical & Electronics Engineering",
      institution: "Sri Prakash College of Engineering (JNTUK)",
      year: "2018",
    },
    {
      degree: "Intermediate (MPC)",
      institution: "Government Junior College",
      year: "2014",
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
    ],
  },
};
