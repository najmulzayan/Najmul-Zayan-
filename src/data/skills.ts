export interface SkillItem {
  name: string;
  category: "Web Development" | "Programming" | "Tools & Platforms" | "Database & Backend" | "Cybersecurity";
  level: "Proficient" | "Intermediate" | "Exploring" | "Learning";
  description: string;
  iconName: string;
}

export const skillCategories = [
  "All",
  "Web Development",
  "Programming",
  "Tools & Platforms",
  "Database & Backend",
  "Cybersecurity"
] as const;

export const skillsData: SkillItem[] = [
  // Web Development
  {
    name: "HTML5 & CSS3",
    category: "Web Development",
    level: "Proficient",
    description: "Semantic markup, modern layout techniques, flexbox, CSS grid, and accessible document structures.",
    iconName: "Code"
  },
  {
    name: "JavaScript (ES6+)",
    category: "Web Development",
    level: "Proficient",
    description: "Asynchronous JS, DOM manipulation, promises, async/await, modern syntax, and client-side logic.",
    iconName: "FileCode"
  },
  {
    name: "Responsive Web Design",
    category: "Web Development",
    level: "Proficient",
    description: "Mobile-first layouts, fluid grids, media queries, touch-friendly interfaces across desktop & mobile.",
    iconName: "Smartphone"
  },
  {
    name: "React.js & Tailwind CSS",
    category: "Web Development",
    level: "Intermediate",
    description: "Component-driven development, custom hooks, atomic utility styling, state management & micro-interactions.",
    iconName: "Layout"
  },
  {
    name: "UI Development",
    category: "Web Development",
    level: "Proficient",
    description: "Building clean, sleek, high-contrast dark/light mode interfaces with glassmorphism and subtle animations.",
    iconName: "Palette"
  },

  // Programming
  {
    name: "Python",
    category: "Programming",
    level: "Intermediate",
    description: "Scripting, automation, basic data handling, syntax comprehension, and backend script logic.",
    iconName: "Terminal"
  },
  {
    name: "Basic Programming Concepts",
    category: "Programming",
    level: "Proficient",
    description: "Object-oriented fundamentals, functions, control flow, loops, arrays, objects, and algorithms.",
    iconName: "Cpu"
  },
  {
    name: "Problem Solving",
    category: "Programming",
    level: "Intermediate",
    description: "Algorithmic thinking, debugging code, breaking complex challenges into manageable logic steps.",
    iconName: "Brain"
  },

  // Tools & Platforms
  {
    name: "Git & GitHub",
    category: "Tools & Platforms",
    level: "Intermediate",
    description: "Version control, branching, commits, repository setup, open-source workflow, and static hosting.",
    iconName: "GitBranch"
  },
  {
    name: "VS Code & Dev Tools",
    category: "Tools & Platforms",
    level: "Proficient",
    description: "Code editing extensions, browser element inspection, console debugging, network analysis.",
    iconName: "Wrench"
  },
  {
    name: "Vite & Build Tools",
    category: "Tools & Platforms",
    level: "Intermediate",
    description: "Modern JavaScript bundling, development server setups, module resolution, and asset minification.",
    iconName: "Zap"
  },

  // Database & Backend Knowledge
  {
    name: "Database Basics",
    category: "Database & Backend",
    level: "Exploring",
    description: "Understanding relational SQL tables, JSON document stores, and key-value storage principles.",
    iconName: "Database"
  },
  {
    name: "API Integration",
    category: "Database & Backend",
    level: "Intermediate",
    description: "Fetching REST APIs, parsing JSON responses, handling async request states, errors, and headers.",
    iconName: "Globe"
  },
  {
    name: "Backend Concepts",
    category: "Database & Backend",
    level: "Exploring",
    description: "Server HTTP requests, middleware pipelines, environment variables, routing, and serverless gateways.",
    iconName: "Server"
  },

  // Cybersecurity
  {
    name: "Cybersecurity Basics",
    category: "Cybersecurity",
    level: "Learning",
    description: "Fundamental security principles (Confidentiality, Integrity, Availability), threat models, and safety hygiene.",
    iconName: "Shield"
  },
  {
    name: "Ethical Hacking Fundamentals",
    category: "Cybersecurity",
    level: "Learning",
    description: "Reconnaissance concepts, network basics, security scanning principles, and defensive mindset.",
    iconName: "Lock"
  },
  {
    name: "Web Application Security",
    category: "Cybersecurity",
    level: "Learning",
    description: "Understanding OWASP Top 10 risks (XSS, SQL Injection, CSRF), HTTP headers, and CORS configurations.",
    iconName: "Eye"
  },
  {
    name: "Secure Coding Practices",
    category: "Cybersecurity",
    level: "Learning",
    description: "Input validation, escaping output, hiding server secrets, sanitizing user data, and HTTPS standards.",
    iconName: "ShieldCheck"
  }
];
