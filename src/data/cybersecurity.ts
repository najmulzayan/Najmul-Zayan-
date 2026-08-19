export interface CybersecurityTopic {
  title: string;
  description: string;
  iconName: string;
  level: "Learning" | "Exploring" | "Researching";
  details: string[];
}

export const cybersecurityData = {
  title: "Cybersecurity & Web Defense Journey",
  subtitle: "Exploring ethical hacking, web security principles, OWASP guidelines, and secure software development.",
  pledge: "I strongly adhere to ethical security guidelines. My cybersecurity exploration is purely educational, defensive, and dedicated to building safer web applications and protecting digital environments.",
  
  focusAreas: [
    {
      title: "Ethical Hacking Fundamentals",
      description: "Understanding network recon, vulnerability scanning concepts, and offensive vs defensive mindsets.",
      iconName: "Terminal",
      level: "Learning" as const,
      details: [
        "Reconnaissance and OSINT methodologies",
        "Understanding network ports and HTTP protocol layers",
        "Ethical boundaries, authorization, and responsible disclosure principles"
      ]
    },
    {
      title: "Web Application Security (OWASP Top 10)",
      description: "Studying common web vulnerabilities such as Cross-Site Scripting (XSS), SQL Injection (SQLi), and CSRF.",
      iconName: "ShieldAlert",
      level: "Learning" as const,
      details: [
        "Analyzing XSS types (Stored, Reflected, DOM-based)",
        "Understanding SQL Injection mechanisms and parameterized queries",
        "Cross-Origin Resource Sharing (CORS) & Authentication flaws"
      ]
    },
    {
      title: "Secure Development & Hardening",
      description: "Applying input validation, output sanitization, security headers, and secure API key management.",
      iconName: "Lock",
      level: "Exploring" as const,
      details: [
        "Configuring HTTP Security Headers (CSP, HSTS, X-Frame-Options)",
        "Isolating API keys in server-side proxies (Zero Key Exposure)",
        "Data sanitization & HTTPS protocol standards"
      ]
    },
    {
      title: "Security Awareness & Research",
      description: "Staying updated with cybersecurity news, threat landscape trends, and safe browsing practices.",
      iconName: "Eye",
      level: "Researching" as const,
      details: [
        "Following threat reports and bug bounty write-ups for educational learning",
        "Phishing defense awareness and multi-factor authentication best practices",
        "Continuous hands-on learning on security practice environments"
      ]
    }
  ]
};
