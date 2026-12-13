export const PROFILE = {
  initials: "PM",
  name: "Parth Makwana",
  roleTitle: "Full-Stack Developer",
  location: "Gujarat, India",
  availability: "Open to Software & Full-Stack Roles",
  email: "pmakwana1908@gmail.com",
  phoneShow: "+91 8140952934",
  phoneLink: "tel:+918140952934",
  githubHandle: "knmaxio0i9878",
  githubUrl: "https://github.com/knmaxio0i9878",
  linkedinUrl: "https://www.linkedin.com/in/parth-makwana-9a49052a0/",
  bio: "I build fast, secure web apps from database to interface, and I’m growing into Java Spring Boot and applied machine learning.",
  rotatingRoles: [
    "MERN Stack Web Applications",
    "Vibe-Coded Full-Stack Systems",
    "RAG & AI-Powered Chatbots",
    "Java Spring Boot & MVC",
  ],
  highlights: [
    { label: "Projects Built", value: "8" },
    { label: "Live Deployments", value: "4" },
    { label: "BCA Score", value: "83.8%" },
  ],
};

export const NAV_ITEMS = [
  { id: "home", label: "Overview" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const COMPETENCIES = [
  {
    title: "Full-Stack MERN Engineering",
    description:
      "Designing end-to-end applications with MongoDB, Express.js, React, and Node.js — including custom storefronts, role-based access, and Razorpay checkout flows.",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "Razorpay"],
  },
  {
    title: "Vibe Coding & Edge Hosting",
    description:
      "Pairing structured TDD contracts with AI-assisted workflows to deliver modular React 19 interfaces, atomic booking APIs, and Cloudflare Workers deployments.",
    tags: ["Cloudflare Workers", "React 19", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "AI / ML & Java Backend",
    description:
      "Building PDF-grounded RAG chatbots with vector databases and prompt engineering, alongside layered MVC backend services in Java Spring Boot.",
    tags: ["Python", "RAG & Vector DB", "OpenAI", "Java Spring Boot"],
  },
];

export const SKILL_GROUPS = [
  {
    group: "Frontend",
    items: ["React", "Tailwind CSS", "JavaScript (ES6+)", "Framer Motion", "HTML5 / CSS3"],
  },
  {
    group: "Backend & Data",
    items: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JWT Auth", "Java & Spring Boot"],
  },
  {
    group: "AI / ML & Cloud",
    items: ["Python", "RAG Systems", "Vector Databases", "Prompt Engineering", "Cloudflare Workers", "Vercel"],
  },
];

export const SCHOOL_SCORES = [
  {
    label: "10th Standard",
    board: "S.S.C. · Gujarat Secondary School",
    school: "Shayona International School",
    years: "March 2020 – 2021",
    value: 71.33,
    accent: "#4F46E5",
    track: "#EEF2FF",
  },
  {
    label: "12th Standard",
    board: "H.S.C. · Gujarat Higher Secondary School",
    school: "Shayona International School",
    years: "March 2021 – 2022",
    value: 78.54,
    accent: "#0D9488",
    track: "#F0FDFA",
  },
];

export const COLLEGE_TIMELINE = [
  {
    step: 1,
    done: true,
    level: "Bachelor’s Degree",
    title: "Bachelor of Computer Applications (BCA)",
    place: "Khyati School of Computer Application, Gujarat University · 2022 – 2025",
    metric: "83.8%",
    label: "Passed with Distinction",
  },
  {
    step: 2,
    done: false,
    level: "Master’s Degree",
    title: "Master of Science in Information Technology (MSCIT)",
    place: "St. Kabir University (SKIPS)",
    metric: "Ongoing",
    label: "Currently pursuing",
  },
];

export const CATEGORY_META = {
  "MERN Stack (Vibe Coding)": {
    badgeBg: "bg-teal-50",
    badgeText: "text-teal-700",
    badgeBorder: "border-teal-200",
    dot: "bg-teal-500",
    hoverBorder: "hover:border-teal-300",
  },
  "MERN Stack": {
    badgeBg: "bg-indigo-50",
    badgeText: "text-indigo-700",
    badgeBorder: "border-indigo-200",
    dot: "bg-indigo-500",
    hoverBorder: "hover:border-indigo-300",
  },
  "AI / ML": {
    badgeBg: "bg-violet-50",
    badgeText: "text-violet-700",
    badgeBorder: "border-violet-200",
    dot: "bg-violet-500",
    hoverBorder: "hover:border-violet-300",
  },
  Java: {
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-800",
    badgeBorder: "border-amber-200",
    dot: "bg-amber-500",
    hoverBorder: "hover:border-amber-300",
  },
};

export const PROJECT_CATEGORIES = [
  "All",
  "MERN Stack",
  "MERN Stack (Vibe Coding)",
  "AI / ML",
  "Java",
];

export const PROJECTS = [
  {
    id: "stagepass",
    title: "StagePass",
    subtitle: "Event management & ticket booking system",
    category: "MERN Stack (Vibe Coding)",
    hostedOn: "Cloudflare Workers",
    live: "https://event-fe.pmakwana1908.workers.dev/",
    code: [
      { label: "Frontend", href: "https://github.com/knmaxio0i9878/Event_FE" },
      { label: "Backend", href: "https://github.com/knmaxio0i9878/Event_BE" },
    ],
    points: [
      "Event discovery dashboard with 5-criteria search by name, venue, category, date, and price range",
      "Race-safe atomic ticket booking, live seat availability meters, and future booking cancellation",
      "Role-protected Admin Studio for event CRUD, seat inventory top-ups, and live KPI tracking",
      "JWT authentication with bcrypt hashing, Demo Sandbox mode, and Cloudflare Workers hosting",
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Cloudflare Workers", "Framer Motion"],
  },
  {
    id: "astroanekant",
    title: "Astroanekant",
    subtitle: "Astrology e-commerce platform",
    category: "MERN Stack",
    hostedOn: null,
    live: "https://astroanekant.com",
    code: [
      { label: "Frontend", href: "https://github.com/TirthDoshi2184/Astro_Anikant_Frontend" },
      { label: "Backend", href: "https://github.com/knmaxio0i9878/AstroAnikantBackend_2" },
    ],
    points: [
      "Storefront for handwear, neck-malas, and finger-rings",
      "Appointment booking system with the astrologer",
      "Customization module for bespoke wearables",
      "Secure online payments integrated with Razorpay",
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Razorpay"],
  },
  {
    id: "advue",
    title: "AdVUE",
    subtitle: "Advertising platform for agencies",
    category: "MERN Stack",
    hostedOn: "Vercel",
    live: "https://ad-vue-front-end-1908.vercel.app",
    code: [
      { label: "Frontend", href: "https://github.com/knmaxio0i9878/AdVUE-FrontEnd" },
      { label: "Backend", href: "https://github.com/knmaxio0i9878/AdVUE-BackEnd" },
    ],
    points: [
      "Enables agencies to promote client products at market level",
      "Pricing engine for hoardings and kiosks calculated by size",
      "Customization module tailored to client campaign needs",
      "Secure online payments integrated with Razorpay",
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Razorpay"],
  },
  {
    id: "lms",
    title: "Learning Management System",
    subtitle: "Online learning platform like Unacademy & BYJU'S",
    category: "MERN Stack",
    hostedOn: null,
    live: null,
    code: [
      { label: "Frontend", href: "https://github.com/knmaxio0i9878/LMS_Frontend" },
      { label: "Backend", href: "https://github.com/knmaxio0i9878/LMS_Backend" },
    ],
    points: [
      "Students browse and enroll in structured online courses",
      "Instructors upload and manage course content, lectures, and study material",
      "Student dashboard to follow enrolled courses and track learning progress",
      "Secure login with separate access for students and instructors backed by REST APIs",
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
  },
  {
    id: "coincue",
    title: "CoinCue",
    subtitle: "Crypto portfolio & exchange price gap tracker",
    category: "MERN Stack",
    hostedOn: "Vercel",
    live: "https://coin-cue-ui-ux.vercel.app/",
    code: [
      { label: "View code", href: "https://github.com/knmaxio0i9878/CoinCue_UI-UX" },
    ],
    points: [
      "Tracks crypto portfolio balance in one clean dashboard",
      "Shows recommended sell amounts for each holding",
      "Compares prices across exchanges to surface live price gaps",
      "Sends gap alerts when the difference crosses a configured threshold",
    ],
    stack: ["React", "UI/UX Design", "Crypto Price Data", "Vercel"],
  },
  {
    id: "secure-life-insurance",
    title: "Secure Life Insurance",
    subtitle: "AI chatbot for insurance queries",
    category: "AI / ML",
    hostedOn: null,
    live: null,
    code: [
      { label: "View code", href: "https://github.com/knmaxio0i9878/Chatbot_SecureInsurance" },
    ],
    points: [
      "AI chatbot built to answer life insurance queries accurately",
      "Connects with OpenRouter AI models using configured API keys",
      "Reads pre-uploaded policy PDFs and answers directly from document context",
      "Integrated with a vector database for semantic retrieval",
    ],
    stack: ["Vector Database", "AIML Libraries", "Basic Django", "Python"],
  },
  {
    id: "rag-chatbot",
    title: "RAG Chatbot",
    subtitle: "Retrieval Augmented Generation with prompt engineering",
    category: "AI / ML",
    hostedOn: null,
    live: null,
    code: [
      { label: "View code", href: "https://github.com/knmaxio0i9878/RAG_Project" },
    ],
    points: [
      "Retrieval-Augmented Generation system built with OpenAI models and PDF loaders",
      "Supports custom role prompting (e.g. acting as a Python engineer)",
      "Generates grounded responses conditioned on both assigned role and document text",
      "Structured prompt engineering for concise, accurate outputs",
    ],
    stack: ["AIML", "Python", "OpenAI", "Prompt Engineering"],
  },
  {
    id: "ecommerce-crud",
    title: "E-commerce CRUD",
    subtitle: "Layered e-commerce platform in Spring Boot",
    category: "Java",
    hostedOn: null,
    live: null,
    code: [
      { label: "View code", href: "https://github.com/knmaxio0i9878/SpringProject_1" },
    ],
    points: [
      "Create, read, update, and delete workflows for an e-commerce catalog",
      "Built on the MVC pattern keeping models, views, and controllers cleanly separated",
      "Structured Maven project following layered Java engineering practices",
    ],
    stack: ["Java", "Spring Boot", "MVC", "Maven"],
  },
];
