/* ==========================================================================
   All portfolio content lives in this one file.
   Edit text, links, skills, experience and projects here — no component
   changes needed.
   ========================================================================== */

export type ProjectCategory = "Frontend" | "Full Stack" | "Mobile" | "AI";

export interface ProjectDetails {
  projectName: string;
  description: string;
  frontend: string;
  backend: string;
  database: string;
  authentication: string;
  /** Models, frameworks and tooling — shown only for AI projects. */
  aiStack?: string;
  src: string;
  deliverables: string[];
}

export interface Project {
  title: string;
  /** One line: the problem and the outcome. */
  summary: string;
  categories: ProjectCategory[];
  tags: string[];
  image: { src: string; width: number; height: number };
  details: ProjectDetails;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  bullets: string[];
  tags: string[];
}

/** Public address of the deployed site — used for SEO tags, sitemap and robots.txt. */
export const siteUrl = "https://shamsudeen123.github.io/portfolio-nextjs";

export const profile = {
  name: "Samsudeen SM",
  initials: "SM",
  title: "Senior AI Full Stack Engineer",
  /** Cycled by the typing effect in the hero. */
  roles: ["Senior AI Full Stack Engineer", "AI Engineer", "Forward Deployed Engineer", "LLM & Agent Systems Builder"],
  location: "Dubai, UAE",
  status: "Open to Senior AI Engineer roles",
  openTo: ["Senior AI Full Stack Engineer", "AI Engineer", "Forward Deployed Engineer"],
  tagline:
    "I turn LLMs into production systems — RAG pipelines, multi-agent workflows and the full-stack products around them — for regulated FinTech and Trading platforms. 7+ years shipping end to end, working directly with the people who use the software.",
  email: "samsudeen.mohammedkunhi@gmail.com",
  /** `phone` is dialled when tapped; `phoneDisplay` is what visitors see. */
  phone: "+971545695979",
  phoneDisplay: "+971 54 569 5979",
  resume: "img/cv/Samsudeen_SM_Resume_AI_Full_Stack_Engineer.pdf",
  photo: "img/hero/1.jpg",
  linkedin: "https://www.linkedin.com/in/skmohd",
  github: "https://github.com/shamsudeen123",
};

/** Stack shown in the scrolling strip under the hero. */
export const marqueeSkills = [
  "LangGraph", "LangChain", "RAG", "Claude", "OpenAI", "MCP Integration", "React.js", "Next.js", "TypeScript",
  "Node.js", "FastAPI", "Python", "Kafka", "PostgreSQL", "AWS", "Azure", "Docker", "Kubernetes",
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "focus", label: "Focus" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: "7+", label: "Years Experience" },
  { value: "4", label: "AI Products Built" },
  { value: "20+", label: "Web & Mobile Apps Shipped" },
  { value: "5K+", label: "Trading Clients Onboarded" },
  { value: "90%+", label: "Test Coverage" },
];

export const about = {
  paragraphs: [
    "I'm a Senior Software Engineer at Emirates NBD, focused on AI. I build LLM-powered products end to end: React and Next.js interfaces, Node.js and FastAPI services, and the RAG pipelines and agent workflows behind them.",
    "I'm most useful where the problem is still fuzzy. I sit with the business, work out what actually needs automating, ship a working version quickly, then harden it with evaluation, guardrails, audit trails and tests. Across FinTech, Healthcare, E-commerce and Trading, I've led teams, mentored engineers and made the architecture calls.",
  ],
};

export interface FocusArea {
  title: string;
  icon: "brain" | "layers" | "handshake";
  text: string;
  points: string[];
}

export const focusAreas: FocusArea[] = [
  {
    title: "AI Engineering",
    icon: "brain",
    text: "LLM applications that survive contact with production and compliance.",
    points: ["RAG with hybrid search, re-ranking and citations", "LangGraph agents with MCP tools and human approval", "Evaluation suites for faithfulness and retrieval quality", "OCR + LLM extraction with confidence scoring"],
  },
  {
    title: "Full Stack Engineering",
    icon: "layers",
    text: "The whole product, not just the model call.",
    points: ["React, Next.js and TypeScript front ends", "Node.js and FastAPI microservices with Kafka and Redis", "Streaming UIs, role-based access and audit trails", "Playwright E2E with 90%+ coverage"],
  },
  {
    title: "Forward Deployed",
    icon: "handshake",
    text: "Close to the customer, accountable for the outcome.",
    points: ["Discovery with stakeholders and end users", "Fast prototype-to-production iteration", "Integration with banking, payment and trading systems", "Direct client work and release ownership"],
  },
];

export const skillGroups: { title: string; skills: string[] }[] = [
  {
    title: "AI & LLM Engineering",
    skills: [
      "LangChain", "LangGraph", "RAG", "AI Agents", "MCP Integration", "OpenAI", "Claude", "Groq", "Vector DB", "OCR", "Evals",
    ],
  },
  {
    title: "Frontend",
    skills: [
      "React.js", "Next.js", "React Native", "TypeScript", "Redux Toolkit", "Zustand", "React Query",
      "Tailwind CSS", "Material UI", "GraphQL", "Vite", "Webpack", "PWA", "Atomic Design",
    ],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "FastAPI", "Spring Boot", "Microservices", "Kafka", "Redis"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "Azure", "Docker", "Kubernetes", "OpenShift", "Jenkins", "GitHub Actions", "Grafana", "CI/CD"],
  },
  { title: "Databases", skills: ["PostgreSQL", "MySQL", "MongoDB", "Oracle DB"] },
  { title: "Testing", skills: ["Playwright", "Jest", "Vitest"] },
  { title: "Languages", skills: ["TypeScript", "JavaScript", "Python", "Java"] },
];

export const experiences: Experience[] = [
  {
    company: "Emirates NBD",
    role: "Senior Software Engineer",
    period: "Jul 2024 – Present",
    location: "Dubai, UAE",
    current: true,
    bullets: [
      "Building AI solutions with LangChain and RAG on Node.js and FastAPI microservices for the bank's Risk, Compliance and Payments platforms.",
      "Led the React front end for those enterprise platforms.",
      "Built the Bawaba integration layer bridging SWIFT and the Payment Hub.",
      "Shortened release cycles with Playwright E2E automation at 90%+ test coverage.",
    ],
    tags: ["React", "Node.js", "FastAPI", "LangChain", "RAG", "Playwright"],
  },
  {
    company: "Panorama Finance",
    role: "Senior Full Stack Engineer",
    period: "Mar 2024 – Jul 2024",
    location: "Dubai, UAE",
    bullets: [
      "Built web & mobile trading platforms with React, Next.js, React Native, Node.js and AWS.",
      "Integrated MT5, real-time market data, payments and KYC/AML for 5K+ clients.",
    ],
    tags: ["React", "Next.js", "React Native", "Node.js", "AWS", "MT5"],
  },
  {
    company: "AppsTeam Technologies",
    role: "Senior Software Engineer",
    period: "Mar 2022 – Nov 2023",
    location: "Kerala, India",
    bullets: [
      "Led frontend engineering and mentored teams; React, Next.js, React Native apps with 10K+ downloads.",
      "Node.js APIs, AWS deployments and release management; worked directly with clients.",
    ],
    tags: ["React", "Next.js", "React Native", "Node.js", "AWS"],
  },
  {
    company: "Emproto Technologies",
    role: "Software Engineer",
    period: "Jul 2019 – Jan 2022",
    location: "Bangalore, India",
    bullets: [
      "End-to-end feature ownership with React.js, Node.js and Express.js — design, APIs, testing, deployment.",
    ],
    tags: ["React.js", "Node.js", "Express.js"],
  },
];

export const award = {
  title: "Lime Light Award",
  org: "AppsTeam Technologies",
  year: "2023",
  image: { src: "img/hero/welcome_web.jpg", width: 1000, height: 666 },
  quote:
    "Received Lime Light Award from Bibin John CEO of Apps Team Technologies. This journey has been a collaborative masterpiece of code, innovation and team work. From late-night debugging session to aha moments of breakthrough, every line of code tells a story of resilience and creativity.",
};

export const education = {
  degree: "Bachelor of Computer Application",
  institution: "Sree Devi College",
  period: "2016 – 2019",
};

export const contact = {
  heading: "Hiring for AI or full-stack? Let's talk.",
  text: "I'm open to Senior AI Full Stack, AI Engineer and Forward Deployed Engineer roles. Send a note, call, or grab my resume.",
};

export const projectFilters: ("All" | ProjectCategory)[] = ["All", "AI", "Full Stack", "Frontend", "Mobile"];

/* --------------------------------------------------------------------------
   Project write-ups (shown in the project details dialog)
   -------------------------------------------------------------------------- */
const AI_ATTENDANCE_SYSTEM: ProjectDetails = {
    projectName: "AI Attendance System",
    description: "Developed an intelligent attendance system that utilizes AI for identification and verification. Created an intuitive dashboard for administrators to manage attendance records, view reports, and add/update/delete employee information. Implemented secure login functionalities for administrators. Developed RESTful APIs to manage data flow between the frontend and backend. Handle authentication, data storage, and retrieval processes securely. Generated comprehensive reports and analytics for attendance patterns.",
    frontend: "HTML, CSS, MUI, Next JS, Redux-toolkit",
    backend: "Node JS",
    database: "MongoDB",
    authentication: "JWT",
    src: "img/service/logo.svg",
    deliverables: ["Fully functional frontend interface developed with Next.js",
    "Secure and scalable backend system built on Node.js",
    "Database structure and implementation",
    "Integration of AI algorithms for accurate identification",
    "Documentation covering system architecture, API endpoints, and usage guidelines"]
}

const HUNTER_FINANCE: ProjectDetails = {
    projectName: "Hunter Finance",
    description: "Developed a robust and user-friendly banking loan application that enables customers to apply for loans, monitor their applications, and manage their accounts. Implemented secure authentication mechanisms to manage user accounts and access levels securely. Designed an intuitive and responsive loan application form that allows customers to apply for various types of loans. Provided a dashboard for admin, dealers and sales person to track their loan application status, displaying updates, required documents, and next steps in the process. Enabled users to manage their accounts, view loan details, payment schedules, transaction history, and account settings. Implemented encryption for sensitive data, secure API endpoints, and adhere to industry-standard security practices to protect user information. Enabled notifications via email or SMS to keep users informed about their loan application status, upcoming payments, and account activities.",
    frontend: "HTML, CSS, MUI, Next JS, Redux-toolkit",
    backend: ".Net",
    database: "MS SQL",
    authentication: "JWT",
    src: "img/service/HF_logo.png",
    deliverables: ["Fully functional frontend interface developed with Next.js",
    "Secure and scalable backend system built on .NET",
    "Database structure and implementation",
    "User authentication and authorization system",
    "Loan application forms and tracking features",
    "Admin dashboard for staff management",
    "Comprehensive documentation covering system architecture, API endpoints, and usage guidelines"]
}

const GOLD_STAR_PRODUCTS: ProjectDetails = {
    projectName: "Gold Star Products",
    description: "Develop a robust eCommerce platform catering specifically to hotels, offering a wide range of equipment and supplies. Implement SEO best practices into the Next.js frontend for enhanced search engine visibility, including metadata optimization, structured data, and URL structures. Showcase a comprehensive inventory of hotel equipment with rich product descriptions, images, and specifications. Incorporated robust search functionalities allowing hotels to easily find equipment based on categories, brands, or specific requirements. Enabled hotels to create accounts, manage profiles, and track order histories securely. Provided a seamless shopping experience with a user-friendly cart system and secure checkout process. Integrated with Odoo for efficient inventory tracking, order management, and stock alerts. Offered order tracking functionalities and send notifications regarding order status and shipping details.",
    frontend: "HTML, CSS, MUI, Next JS, Redux-toolkit",
    backend: "Odoo",
    database: "My SQL",
    authentication: "JWT",
    src: "img/service/GSP.jpg",
    deliverables: ["SEO-optimized eCommerce platform for hotel equipment using Next.js frontend and Odoo backend.",
"Integrated frontend and backend systems for efficient data handling.",
"Robust product catalog, shopping cart, and checkout functionalities.",
"Secure payment gateway integration and order management system.",
"Comprehensive documentation covering system architecture, API endpoints, SEO practices, and usage guidelines."]
}

const GS_WEB: ProjectDetails = {
    projectName: "Growthscape Web",
    description: "Developed an application for hospitals to efficiently evaluate and manage student rotations and assessments. Implemented secure login functionalities for hospital staff, students, and administrators. Allow users to create and manage their profiles. Provided a platform for hospitals to manage student rotations, including scheduling, assignment to departments, and tracking progress. Offered assessment forms and tools for hospital staff to evaluate students based on performance, skills, and learning objectives. Enabled staff to provide feedback to students and generate detailed reports on their performance and progress during rotations. Developed full fledged graph using victory chart from scratch for the evaluation analytics.",
    frontend: "HTML, CSS, MUI, React JS, Redux",
    backend: "Node JS",
    database: "My SQL",
    authentication: "JWT",
    src: "img/service/growthscape.png",
    deliverables: ["Fully functional frontend interface developed with Next.js",
    "Secure and scalable backend system built on Node.js",
    "Database structure and implementation",
    "User authentication and profile management system",
    "Student rotation management and assessment tools",
    "Feedback and reporting features",
    "Comprehensive documentation covering system architecture, API endpoints, and usage guidelines"]
}

const GS_MOB: ProjectDetails = {
    projectName: "Growthscape Mobile",
    description: "Developed an application for hospitals to efficiently evaluate and manage student rotations and assessments. Implemented secure login functionalities for hospital staff, students, and administrators. Allow users to create and manage their profiles. Provided a platform for hospitals to manage student rotations, including scheduling, assignment to departments, and tracking progress. Offered assessment forms and tools for hospital staff to evaluate students based on performance, skills, and learning objectives. Enabled staff to provide feedback to students and generate detailed reports on their performance and progress during rotations.",
    frontend: "React Native",
    backend: "Node JS",
    database: "My SQL",
    authentication: "JWT",
    src: "img/service/growthscape.png",
    deliverables: ["Fully functional frontend interface developed with Next.js",
    "Secure and scalable backend system built on Node.js",
    "Database structure and implementation",
    "User authentication and profile management system",
    "Student rotation management and assessment tools",
    "Feedback and reporting features",
    "Comprehensive documentation covering system architecture, API endpoints, and usage guidelines"]
}

const EBT: ProjectDetails = {
    projectName: "Epic Bug Tracker",
    description: "Developed a comprehensive bug tracking application, facilitating efficient management and resolution of software issues. Implemented secure user authentication and role-based access control for administrators, developers, and testers. Provided an intuitive interface for users to report bugs, including details such as bug severity, description, screenshots, and attachments. Enabled administrators to assign bugs to specific developers or teams and track bug status. Facilitated communication between team members by allowing comments, updates, and attachments within bug reports. Created dashboards and reports displaying bug statistics, such as open/closed bugs and bug resolution time. Utilized Odoo's database and APIs for seamless data handling, bug storage, and user management. Offered ticket creation with both quick and detailed creation. Included test case section for QA team for enabling entire feature work flow.",
    frontend: "HTML, CSS, Bootstrap, Next JS, Redux-toolkit",
    backend: "Odoo",
    database: "My SQL",
    authentication: "JWT",
    src: "img/service/EBT.svg",
    deliverables: ["Bug tracking application using Next.js frontend and Odoo backend with robust functionalities.",
    "User-friendly bug reporting, tracking, and collaboration features.",
    "Integration of user authentication, access control, and reporting tools."]
}

const BTF: ProjectDetails = {
    projectName: "Black Tulip Flowers",
    description: "Created an advanced eCommerce platform specializing in flowers, offering a seamless shopping experience for customers and efficient management for administrators. Showcased a diverse range of flowers, bouquets, arrangements, and gifts with high-quality images and detailed descriptions. Implemented robust search functionalities allowing customers to easily find specific flowers based on categories, occasions, colors, or arrangements. Enabled customers to create accounts, manage profiles, view order history, and save favorite selections. Provided a user-friendly cart system, allowing customers to add items, review selections, and securely complete purchases. Offered order tracking functionalities and send notifications regarding order status, shipment details, and delivery schedules. Allowed administrators to manage product listings, update inventory, add new items, and remove out-of-stock products. Monitored and process customer orders, manage order statuses, and handle shipping and delivery information. Controlled user accounts, permissions, and access levels, ensuring secure access to admin functionalities. Generated reports on sales, popular products, customer preferences, and inventory insights for better decision-making.",
    frontend: "HTML, CSS, MUI, React JS, Redux-toolkit",
    backend: "Node JS",
    database: "Mongo DB",
    authentication: "JWT",
    src: "img/service/BTF_logo.webp",
    deliverables: ["User-friendly customer frontend and intuitive admin portal using React.js.",
    "Secure and scalable backend system built on Node.js",
    "Comprehensive product catalog, shopping cart, and order management features.",
    "User authentication and account management systems.",
    "Reporting and analytics functionalities for administrators."]
}

const BENESYS: ProjectDetails = {
    projectName: "Benesys",
    description: "Developed a comprehensive Learning Management System (LMS) named Benesys to facilitate organizations in sending employees for new courses and learning programs. Implemented secure login functionality with role-based access control for administrators, instructors, and employees. Provided a user-friendly interface to browse available courses, including details like course descriptions, duration, prerequisites, and enrollment options. Allow employees to enroll in courses, track their progress, and view completion certificates or achievements. Enable administrators and instructors to add new courses, update existing ones, and set up assessments. Provided tools to monitor employee progress, track completed courses, and generate reports on individual or group learning activities",
    frontend: "HTML, CSS, MUI, React JS, Redux-toolkit",
    backend: ".Net",
    database: "MS SQL",
    authentication: "JWT",
    src: "img/service/benesys_logo.png",
    deliverables: ["A fully functional Learning Management System (LMS) using React.js for frontend and .NET for backend.",
    "User-friendly interfaces for course browsing, enrollment, and progress tracking.",
    "Secure user authentication and role-based access control.",
    "Comprehensive reporting and analytics features for tracking employee learning activities."]
}
const AI_DMS: ProjectDetails = {
    projectName: "AI Document Management System (DMS)",
    description: "Built an AI-powered Document Management System for a FinTech lender handling loan and credit card applications. Customers and branch staff upload documents such as identity proofs, salary certificates, bank statements and trade licences, and the system automatically classifies each one, extracts the key fields with OCR and LLMs, and checks them against the application data. Mismatches, missing documents and expired IDs are flagged before the case reaches a credit officer. Officers can search across a customer's documents in plain language and get a summary of the case with links back to the source pages. Low-confidence extractions go to a maker-checker review queue, sensitive data is masked, and every action is recorded in an audit trail for compliance.",
    frontend: "React JS, TypeScript, Redux Toolkit, Material UI",
    backend: "Node JS, FastAPI, Kafka",
    database: "PostgreSQL, Vector DB, Redis",
    authentication: "JWT",
    aiStack: "LangChain, RAG, OCR, OpenAI, Claude, Vector DB",
    src: "img/service/ai-dms.svg",
    deliverables: ["Automatic classification of loan and credit card documents",
    "OCR and LLM extraction of key fields with confidence scores",
    "Validation of extracted data against the application, with mismatch alerts",
    "Plain-language document search and case summaries with source links",
    "Maker-checker review queue for low-confidence results",
    "PII masking and a full audit trail for compliance"]
}

const RAG_ASSISTANT: ProjectDetails = {
    projectName: "RAG Knowledge Assistant",
    description: "Built a retrieval-augmented chat assistant that lets teams ask questions over internal policy, process and product documents in plain language. Documents are ingested, chunked and embedded into a vector database, then retrieved with hybrid search and re-ranking so answers stay grounded in the source material. Responses are streamed to the UI with citations linking back to the exact passages used. Added conversation memory, role-based access so users only retrieve documents they are allowed to see, and guardrails that make the assistant decline when the sources do not contain an answer. Set up an evaluation suite to track answer faithfulness and retrieval quality on every change.",
    frontend: "Next JS, TypeScript, Tailwind CSS, React Query",
    backend: "FastAPI, Python",
    database: "PostgreSQL, Vector DB",
    authentication: "JWT",
    aiStack: "LangChain, RAG, OpenAI, Claude, Vector DB",
    src: "img/service/ai-rag.svg",
    deliverables: ["Document ingestion pipeline with chunking and embeddings",
    "Hybrid retrieval with re-ranking over a vector database",
    "Streaming chat interface with source citations",
    "Role-based access control on retrieved documents",
    "Evaluation suite for answer faithfulness and retrieval quality"]
}

const AGENT_PLATFORM: ProjectDetails = {
    projectName: "AI Agent Workflow Platform",
    description: "Built a multi-agent platform that automates multi-step operational tasks which previously needed manual hand-offs. A supervisor agent plans the work and routes steps to specialised agents, each built as a LangGraph state graph with persistent checkpoints so long-running tasks can pause and resume. Agents reach internal systems through MCP servers, giving every tool a typed, auditable interface. Sensitive actions stop for human approval before they run, and each run is traced end to end so teams can replay decisions, measure cost and latency, and debug failures. Fast open-weight models on Groq handle routing and classification while larger models handle reasoning.",
    frontend: "React JS, TypeScript, Zustand",
    backend: "Node JS, FastAPI, Kafka",
    database: "PostgreSQL, Redis",
    authentication: "JWT",
    aiStack: "LangGraph, AI Agents, MCP Integration, Claude, Groq",
    src: "img/service/ai-agents.svg",
    deliverables: ["Supervisor and specialist agents built as LangGraph state graphs",
    "MCP servers exposing internal tools to agents",
    "Human-in-the-loop approval for sensitive actions",
    "Persistent checkpoints for pausing and resuming long-running tasks",
    "Run tracing dashboard with cost and latency metrics"]
}

/* --------------------------------------------------------------------------
   Project cards
   -------------------------------------------------------------------------- */

export const projects: Project[] = [
  {
    title: "AI Document Management System",
    summary:
      "Loan and credit card applications were slowed by manual document checks → AI that classifies, extracts and validates documents before they reach a credit officer.",
    categories: ["AI", "Full Stack"],
    tags: ["LangChain", "RAG", "OCR", "FastAPI", "React JS"],
    image: { src: "img/service/ai-dms.svg", width: 96, height: 96 },
    details: AI_DMS,
  },
  {
    title: "RAG Knowledge Assistant",
    summary:
      "Teams lost time searching internal documents → a chat assistant that answers in plain language with cited sources.",
    categories: ["AI", "Full Stack"],
    tags: ["LangChain", "RAG", "FastAPI", "Next JS", "Vector DB"],
    image: { src: "img/service/ai-rag.svg", width: 96, height: 96 },
    details: RAG_ASSISTANT,
  },
  {
    title: "AI Agent Workflow Platform",
    summary:
      "Multi-step operational tasks needed manual hand-offs → LangGraph agents that plan, call tools over MCP and pause for human approval.",
    categories: ["AI", "Full Stack"],
    tags: ["LangGraph", "AI Agents", "MCP", "Claude", "React JS"],
    image: { src: "img/service/ai-agents.svg", width: 96, height: 96 },
    details: AGENT_PLATFORM,
  },
  {
    title: "Growthscape Web",
    summary:
      "Hospitals needed to evaluate and manage student rotations → one platform for scheduling, assessments, feedback and evaluation analytics.",
    categories: ["Full Stack"],
    tags: ["React JS", "Redux", "MUI", "Node JS", "My SQL"],
    image: { src: "img/service/growthscape.png", width: 1024, height: 1024 },
    details: GS_WEB,
  },
  {
    title: "Growthscape Mobile",
    summary:
      "Hospital staff and students needed rotations on the go → a mobile app for schedules, assessments and progress reports.",
    categories: ["Mobile"],
    tags: ["React Native", "Node JS", "My SQL"],
    image: { src: "img/service/growthscape.png", width: 1024, height: 1024 },
    details: GS_MOB,
  },
  {
    title: "Hunter Finance",
    summary:
      "Customers needed a simple way to apply for and track loans → a secure banking loan application with dashboards for admins, dealers and sales.",
    categories: ["Frontend"],
    tags: ["Next JS", "Redux-toolkit", "MUI", ".Net", "MS SQL"],
    image: { src: "img/service/HF_logo.png", width: 308, height: 104 },
    details: HUNTER_FINANCE,
  },
  {
    title: "Gold Star Products",
    summary:
      "Hotels needed one place to source equipment → an SEO-optimized eCommerce platform with search, checkout and Odoo-backed inventory.",
    categories: ["Frontend"],
    tags: ["Next JS", "Redux-toolkit", "MUI", "Odoo", "My SQL"],
    image: { src: "img/service/GSP_web.jpg", width: 1400, height: 544 },
    details: GOLD_STAR_PRODUCTS,
  },
  {
    title: "AI Attendance System",
    summary:
      "Manual attendance tracking → AI-based identification and verification with an admin dashboard, reports and analytics.",
    categories: ["AI", "Full Stack"],
    tags: ["Next JS", "Redux-toolkit", "MUI", "Node JS", "MongoDB"],
    image: { src: "img/service/logo.svg", width: 282, height: 39 },
    details: AI_ATTENDANCE_SYSTEM,
  },
  {
    title: "Epic Bug Tracker",
    summary:
      "Teams needed to manage and resolve software issues → bug reporting, assignment, test cases and dashboards with role-based access.",
    categories: ["Frontend"],
    tags: ["Next JS", "Redux-toolkit", "Bootstrap", "Odoo", "My SQL"],
    image: { src: "img/service/EBT.svg", width: 56, height: 56 },
    details: EBT,
  },
  {
    title: "Benesys",
    summary:
      "Organizations needed to send employees on courses → a Learning Management System with enrollment, progress tracking and reports.",
    categories: ["Frontend"],
    tags: ["React JS", "Redux-toolkit", "MUI", ".Net", "MS SQL"],
    image: { src: "img/service/benesys_logo.png", width: 500, height: 179 },
    details: BENESYS,
  },
  {
    title: "Black Tulip Flowers",
    summary:
      "A florist needed seamless shopping and efficient management → an eCommerce storefront plus an admin portal for orders, inventory and reports.",
    categories: ["Full Stack"],
    tags: ["React JS", "Redux-toolkit", "MUI", "Node JS", "Mongo DB"],
    image: { src: "img/service/BTF_logo.webp", width: 771, height: 253 },
    details: BTF,
  },
];
