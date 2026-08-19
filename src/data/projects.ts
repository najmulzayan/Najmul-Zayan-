export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: "Web Development" | "Programming" | "Cybersecurity" | "UI/UX";
  technologies: string[];
  imageUrl: string;
  githubUrl: string;
  liveDemoUrl: string;
  featured: boolean;
  features: string[];
  securityHighlights?: string[];
  date: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "zayan-ai-portfolio",
    title: "Najmul Zayan — AI-Powered Portfolio",
    shortDescription: "Modern, responsive, futuristic developer portfolio with multi-provider AI assistant fallback architecture.",
    fullDescription: "A high-performance personal portfolio built with React, Vite, and Tailwind CSS. Features futuristic dark/light glassmorphism design, responsive navigation, SEO microdata, and 'Zayan AI' — an embedded intelligent AI portfolio assistant with a secure multi-provider backend gateway.",
    category: "Web Development",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Express", "Gemini AI", "Vite"],
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/najmulzayan/najmul-zayan-portfolio",
    liveDemoUrl: "https://najmulzayan.dev",
    featured: true,
    features: [
      "Futuristic dark navy & electric blue aesthetic with glassmorphism cards",
      "Embedded AI Assistant (Zayan AI) with knowledge-base fallback system",
      "Multi-provider backend gateway ready (Gemini, Grok, OpenAI, Fourth Provider)",
      "Dark/Light/System theme mode switcher with persistent preference",
      "Full SEO optimization: JSON-LD Person schema, OpenGraph, Sitemap, Canonical tags",
      "Interactive Cybersecurity section & ethical security scanner demo"
    ],
    securityHighlights: [
      "Zero client-side API key leakage (100% server-side proxy endpoint)",
      "Prompt injection defense filtering",
      "Input validation & CORS protection headers"
    ],
    date: "2026"
  },
  {
    id: "cyber-sentinel-dashboard",
    title: "Web Security Inspector & Header Analyzer",
    shortDescription: "Client-side educational web security header & SSL practice analysis tool.",
    fullDescription: "An interactive educational dashboard designed for web developers and cybersecurity learners to evaluate security headers (CSP, HSTS, X-Frame-Options), detect common OWASP misconfigurations, and practice secure coding checklists.",
    category: "Cybersecurity",
    technologies: ["JavaScript", "HTML5", "CSS3", "Security Headers", "Web Security"],
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/najmulzayan/web-security-inspector",
    liveDemoUrl: "https://najmulzayan.github.io/web-security-inspector",
    featured: true,
    features: [
      "Interactive HTTP Response Header security evaluation",
      "OWASP Top 10 web vulnerability educational breakdown",
      "Client-side security score computation and remediation tips",
      "Content Security Policy (CSP) builder & generator",
      "Clean dark mode interface with exportable security reports"
    ],
    securityHighlights: [
      "100% Client-side sandbox execution without intrusive network scans",
      "Sanitizes all input data before display"
    ],
    date: "2025"
  },
  {
    id: "dev-toolbox-hub",
    title: "Developer Utility Suite & Code Helper",
    shortDescription: "A suite of fast, lightweight online web tools for developers and students.",
    fullDescription: "A collection of web-based utility tools including JSON formatting, Base64 encoder/decoder, Password strength estimator, Hash generator simulator, and Markdown live preview created to streamline daily web programming workflows.",
    category: "Web Development",
    technologies: ["React", "JavaScript", "Tailwind CSS", "Web APIs"],
    imageUrl: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/najmulzayan/dev-toolbox-hub",
    liveDemoUrl: "https://najmulzayan.github.io/dev-toolbox-hub",
    featured: true,
    features: [
      "Instant client-side JSON formatting & linting",
      "Password entropy and strength calculator",
      "Regex tester & string transformation utilities",
      "Lightweight, offline-capable PWA architecture"
    ],
    date: "2025"
  },
  {
    id: "py-automation-toolkit",
    title: "Python Automation Scripts & System Utilities",
    shortDescription: "Collection of Python scripts for file management, data extraction, and system task automation.",
    fullDescription: "A repository of Python scripts demonstrating core programming fundamentals, file batch processing, web scraping practice, CSV data parsing, and automated reporting scripts tailored for beginner-to-intermediate python learning.",
    category: "Programming",
    technologies: ["Python", "Scripting", "Automation", "File I/O"],
    imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/najmulzayan/python-automation-scripts",
    liveDemoUrl: "https://github.com/najmulzayan/python-automation-scripts",
    featured: false,
    features: [
      "Batch file renaming and folder organizing scripts",
      "Automated web data extraction and parsing",
      "CLI tools with friendly user prompt interactions",
      "Clean modular code structure with docstrings"
    ],
    date: "2025"
  },
  {
    id: "responsive-business-landing",
    title: "Modern Business & Service Landing Page",
    shortDescription: "Sleek, responsive landing page layout optimized for speed, SEO, and conversions.",
    fullDescription: "A clean, high-performance business landing page designed with modern HTML5, Tailwind CSS, and vanilla JS. Built with mobile-first responsiveness, smooth scroll navigation, contact modal, and accessibility compliance.",
    category: "Web Development",
    technologies: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/najmulzayan/responsive-business-landing",
    liveDemoUrl: "https://najmulzayan.github.io/responsive-business-landing",
    featured: false,
    features: [
      "100/100 Google Lighthouse performance rating target",
      "Mobile navigation menu with smooth transitions",
      "Accessible form validation and interactive components",
      "Cross-browser testing across Chrome, Firefox, Safari & Mobile Edge"
    ],
    date: "2025"
  },
  {
    id: "zayan-ecommerce-store",
    title: "Zayan Mart — E-Commerce Shop & Cart System",
    shortDescription: "Full-featured online shop with product search, category filtering, cart management & checkout flow.",
    fullDescription: "A modern responsive E-Commerce application with category filters, price search, instant shopping cart drawer, order summary calculator, and mock payment checkout gateway built for seamless mobile shopping.",
    category: "Web Development",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Cart State", "Local Storage"],
    imageUrl: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/najmulzayan/zayan-mart-ecommerce",
    liveDemoUrl: "https://najmulzayan.github.io/zayan-mart-ecommerce",
    featured: true,
    features: [
      "Dynamic product grid with category filtering & price sorting",
      "Interactive shopping cart with item quantity controls",
      "Instant checkout drawer with subtotal & tax computation",
      "Persistent cart state using localStorage",
      "100% mobile-friendly responsive e-commerce layout"
    ],
    date: "2026"
  },
  {
    id: "ai-study-planner",
    title: "Smart Task & Study Schedule Planner",
    shortDescription: "Interactive productivity dashboard for tracking study goals, daily routines, and deadlines.",
    fullDescription: "A sleek productivity app designed for students and developers to manage daily tasks, set pomodoro focus timers, track weekly study progress with visual stats, and organize project milestones.",
    category: "Web Development",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Lucide Icons"],
    imageUrl: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1200&q=80",
    githubUrl: "https://github.com/najmulzayan/smart-study-planner",
    liveDemoUrl: "https://najmulzayan.github.io/smart-study-planner",
    featured: false,
    features: [
      "Interactive task checklist with drag-and-drop flow",
      "Integrated Pomodoro focus timer with notification sounds",
      "Weekly study goal progress bar & streak counter",
      "Exportable task reports and local backup"
    ],
    date: "2026"
  }
];
