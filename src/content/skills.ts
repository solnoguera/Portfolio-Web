import type { SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  { category: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "SQL", "Solidity"] },
  {
    category: "Frontend",
    items: [
      "React",
      "Next.js",
      "React Native",
      "Redux",
      "Tailwind CSS",
      "Material UI",
      "Responsive & accessible UI",
      "Figma",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "NestJS", "Express", "REST API design", "WebSockets (Socket.IO)", "Webhooks", "Kafka", "Redis"],
  },
  {
    category: "AI",
    items: [
      "Claude Code (parallel agents)",
      "Cursor",
      "Codex",
      "OpenAI API",
      "LLM integration",
      "AI-assisted testing & debugging",
    ],
  },
  {
    category: "Databases",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Schema design & migrations",
      "Query optimization",
      "Sequelize",
      "Mongoose",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: [
      "AWS (EC2, Lambda, ECS, EKS, ECR, S3, IAM, Secrets Manager, CloudWatch, Route 53)",
      "Docker",
      "GitHub Actions",
      "Datadog",
    ],
  },
  {
    category: "Payments & Integrations",
    items: ["Stripe Connect", "Cash App Pay", "DocuSign", "Webhook-driven transaction flows"],
  },
  { category: "Testing", items: ["Jest", "Playwright", "Mocha", "Unit · integration · e2e · regression"] },
  {
    category: "Blockchain",
    items: ["Smart contracts (ERC-20, ERC-721)", "EIP-712", "EVM", "Ethers.js", "Web3.js", "MetaMask"],
  },
];

/** Logos-style ticker in the hero; a curated subset, not the full list. */
export const marquee = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "MongoDB",
  "Stripe",
  "Kafka",
  "AWS",
  "Docker",
  "OpenAI API",
  "Claude Code",
  "React Native",
  "Solidity",
  "Playwright",
];
