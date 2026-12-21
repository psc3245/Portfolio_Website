import type { Project } from "../types";

export const projects: Project[] = [
  {
    name: "Real Life Overall",
    technologies: ["TypeScript", "React", "Vite", "TanStack Query", "Expo", "Hono", "Cloudflare Workers", "Drizzle", "PostgreSQL", "Zod", "LLMs"],
    description:
      "A 2K-style overall rating for your real life, on the web and in an iOS app. You log your day, and an LLM adjusts each attribute with a reason and evidence. Every change is stored in a ledger, so the app can explain why a rating moved, and code validates and caps what the model can change.",
    github_link: "https://github.com/psc3245/Real-Life-Overall",
    deployment_link: "https://getovr.dev",
    status: "Live",
  },
  {
    name: "Prediction Market Matcher",
    technologies: ["Python", "httpx", "spaCy", "pytest"],
    description:
      "Finds markets on Kalshi and Polymarket that resolve to the same real-world event. Rule-based checks on deadlines, entities, and thresholds narrow the candidates, then a local LLM compares titles and full resolution rules. It asks twice with the order swapped, because a wrong pair is far worse than a missed one.",
    github_link: "https://github.com/psc3245/Prediction-Market-Arbitrage-Engine",
    deployment_link: "",
    status: "In Progress",
  },
  {
    name: "KittyCatQuant: AI Stock Trading Simulator",
    technologies: ["C#", "ASP.NET Core", "Entity Framework Core", "SignalR", "PostgreSQL", "React", "Recharts", "Axios", "OpenAI"],
    description:
      "Senior project: a full-stack trading simulator with portfolios, watchlists, price data, and financial news. Its AI assistant chats over SignalR and calls tools to look up stocks, estimate trades, and execute them in the user's simulated portfolio.",
    github_link: "https://github.com/psc3245/Senior-Project",
    deployment_link: "",
    status: "Completed",
  },
  {
    name: "Habit Tracker",
    technologies: ["JavaScript", "React", "Vite", "Node.js", "Express", "PostgreSQL", "Zod"],
    description:
      "A notebook-themed habit tracker with several habit types, custom recurrence, a calendar, and stats. The React frontend talks to a separate Express and PostgreSQL REST API (Habit-Tracker-Backend on GitHub), layered into routes, controllers, services, and repositories.",
    github_link: "https://github.com/psc3245/Habit-Tracker",
    deployment_link: "https://habit-tracker-psc3245.vercel.app",
    status: "Completed",
  },
  {
    name: "Habit Tracker Backend",
    technologies: ["Node.js", "Express", "PostgreSQL", "Neon", "Zod"],
    description:
      "A Node.js and Express REST API for the Habit Tracker. It uses a layered routes, controllers, services, and repositories architecture for users, habits, completions, and settings.",
    github_link: "https://github.com/psc3245/Habit-Tracker-Backend",
    deployment_link: "",
    status: "Status Not Documented",
  },
  {
    name: "Card Game",
    technologies: ["C++", "SFML"],
    description:
      "A desktop version of the card game Ride the Bus, written in C++17 with SFML. It has a main menu with player selection and a scene system for switching between screens.",
    github_link: "https://github.com/psc3245/Card-Game",
    deployment_link: "",
    status: "Under Development",
  },
];
