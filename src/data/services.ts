export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  features: string[];
  badge?: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "website-development",
    title: "Website Development",
    shortDescription: "Custom, modern, and clean websites built from scratch tailored to your brand or personal profile.",
    fullDescription: "From personal portfolio sites to custom web pages, I craft clean, well-structured, and standards-compliant websites tailored to express your digital identity effectively.",
    iconName: "Globe",
    features: [
      "Custom HTML/CSS & React architectures",
      "Clean, modern, and readable layout design",
      "Fast loading speed & light footprint",
      "SEO-friendly markup structure"
    ],
    badge: "Popular"
  },
  {
    id: "responsive-design",
    title: "Responsive Website Design",
    shortDescription: "Ensuring your website looks flawless on mobile phones, tablets, laptops, and wide desktop screens.",
    fullDescription: "Mobile users represent over 60% of web traffic. I design and build fluid, touch-optimized layouts that automatically adapt seamlessly to all device screens.",
    iconName: "Smartphone",
    features: [
      "Mobile-first CSS breakpoint architecture",
      "Touch-friendly buttons & gestures",
      "Optimized images for mobile bandwidth",
      "Tested on Android and iOS viewports"
    ]
  },
  {
    id: "landing-page",
    title: "Landing Page Development",
    shortDescription: "High-impact, single-page landing websites focused on clarity, user engagement, and call-to-actions.",
    fullDescription: "Whether launching a product, service, or personal initiative, I build striking, high-converting landing pages with clear hierarchy and micro-interactions.",
    iconName: "Layout",
    features: [
      "Attention-grabbing hero section",
      "Clear call-to-action buttons (CTAs)",
      "Interactive feature showcases",
      "Fast page-load metrics"
    ]
  },
  {
    id: "frontend-development",
    title: "Frontend Web Development",
    shortDescription: "Building interactive user interfaces using modern JavaScript, React, and Tailwind CSS.",
    fullDescription: "Translating mockups or ideas into interactive, stateful web applications with modern component structures, smooth transitions, and state management.",
    iconName: "Code",
    features: [
      "React component architecture",
      "Tailwind CSS styling",
      "Interactive state management",
      "Reusable & modular code patterns"
    ],
    badge: "Core Tech"
  },
  {
    id: "website-customization",
    title: "Website Customization & Fixes",
    shortDescription: "Modifying existing website templates, fixing layout bugs, and updating design styles.",
    fullDescription: "Need changes on an existing site? I help refine visual styles, repair broken CSS layouts, add new UI sections, or improve typography and spacing.",
    iconName: "Sliders",
    features: [
      "CSS layout and responsive bug fixes",
      "UI redesign & typography updates",
      "Adding new sections or components",
      "Cross-browser bug troubleshooting"
    ]
  },
  {
    id: "web-app-dev",
    title: "Web Application Development",
    shortDescription: "Building lightweight web utilities, interactive dashboards, and client-side tools.",
    fullDescription: "Developing interactive web tools, calculators, content dashboards, and web utility applications with intuitive user flows and state persistence.",
    iconName: "Layers",
    features: [
      "Dynamic interactive user interfaces",
      "Client-side state & local storage logic",
      "Form validation and dynamic inputs",
      "Clean UI feedback indicators"
    ]
  },
  {
    id: "api-integration",
    title: "API Integration",
    shortDescription: "Connecting web frontends to REST APIs, external data sources, and backend services.",
    fullDescription: "Fetching dynamic data from third-party APIs or backend microservices, transforming responses, and presenting data clearly on the user interface.",
    iconName: "Server",
    features: [
      "Asynchronous data fetching with async/await",
      "Handling loading states & network errors gracefully",
      "JSON data parsing & state binding",
      "Secure API proxy setup"
    ]
  },
  {
    id: "basic-web-security",
    title: "Basic Website Security Checklist",
    shortDescription: "Implementing fundamental web security measures, HTTP headers, and secure coding practices.",
    fullDescription: "Helping web pages adopt security best practices: Content Security Policy (CSP), HTTPS headers, input sanitization, and hiding sensitive environment credentials.",
    iconName: "ShieldCheck",
    features: [
      "HTTP Security Headers configuration guidance",
      "Input validation & XSS prevention practice",
      "CORS and environment secret isolation",
      "Web security hygiene checklist"
    ],
    badge: "Security Focused"
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website Development",
    shortDescription: "Creating personalized, professional portfolio websites for students, developers, and professionals.",
    fullDescription: "Crafting custom portfolio websites complete with project showcases, skill categories, contact forms, social links, and optional AI chatbot integration.",
    iconName: "UserCheck",
    features: [
      "Personal brand visual identity",
      "Project cards with GitHub / Live links",
      "Contact form & social links",
      "Resume download integration"
    ]
  }
];
