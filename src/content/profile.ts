import type { Education, Metric, Profile } from "./types";

export const profile: Profile = {
  name: "Sol Noguera",
  role: "Senior Full Stack Engineer",
  stack: "Node.js · React · TypeScript · AI/LLM",
  rotatingDomains: ["Fintech & Payments", "Multi-tenant SaaS", "GovTech", "HealthTech", "Web3", "AI products"],
  tagline:
    "I've spent 6+ years shipping high-quality, scalable software where money and compliance are on the line, from a USD 1B+/yr payments platform to LLM features used by 2,000+ government agencies.",
  summary: [
    "I'm a Senior Full Stack Engineer with over 6 years of experience building web and mobile applications across Fintech & Payments, Multi-tenant SaaS, GovTech, HealthTech and Web3, with TypeScript, React, React Native, Next.js, Node.js, NestJS, Express, PostgreSQL and MongoDB.",
    "I take full ownership of my work and thrive solving complex problems in production: diagnosing root causes from metrics, shipping the fix, running the migration and making sure every affected user gets their money. I've led projects end to end as a sole engineer.",
    "I integrate AI tools into my daily workflow, from Claude Code skills that diagnose incidents and draft post-mortems to parallel agents on larger tasks, to deliver faster without compromising quality. Every line of AI-generated code gets reviewed, tested and refactored before it reaches production.",
    "I communicate clearly in English and Spanish, work comfortably with product managers, clients and non-technical stakeholders, and enjoy mentoring teammates.",
  ],
  location: "Buenos Aires, Argentina",
  availability: "Remote (US / EU time zones) · Available immediately",
  email: "noguerasol22@gmail.com",
  siteUrl: "https://portfolio-soln.netlify.app",
  resumeHref: "/Sol_Noguera_CV.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/solnoguera", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/solnoguera", icon: "linkedin" },
    { label: "Email", href: "mailto:noguerasol22@gmail.com", icon: "mail" },
  ],
};

export const metrics: Metric[] = [
  {
    value: 85,
    prefix: "~",
    suffix: "%",
    display: "~85%",
    label: "fewer payment incidents, resolved in minutes instead of hours, with AI-assisted incident response",
    source: "Squire",
  },
  {
    value: 1,
    prefix: "USD ",
    suffix: "B+",
    display: "USD 1B+",
    label: "in yearly payments flowing through the platform I kept healthy in production",
    source: "Squire",
  },
  {
    value: 100,
    prefix: "~",
    suffix: "%",
    display: "~100%",
    label: "success rate from day one launching Cash App Pay as a new payment method",
    source: "Squire",
  },
  {
    value: 2000,
    suffix: "+",
    display: "2,000+",
    label: "government agencies using my LLM feature to query contracts in plain language",
    source: "OpenGov",
  },
];

export const education: Education[] = [
  {
    institution: "National University of Hurlingham",
    credential: "University Technical Degree in Programming",
    period: "Expected Dec 2026",
  },
  { institution: "Coderhouse", credential: "React.js and React Native certifications", period: "2022" },
];

export const languages = [
  { name: "Spanish", level: "Native" },
  { name: "English", level: "Professional working proficiency · Cambridge B2 First · 2+ years with U.S. companies" },
];
