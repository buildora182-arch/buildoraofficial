/**
 * BuilDora — single source of truth for everything the team may want to edit.
 * Update numbers, handles, links, services, projects and team here; pages read from this file.
 */
import campusCartThumb from "@/assets/project-campuscart.jpg.asset.json";
import attendEaseThumb from "@/assets/project-attendease.jpg.asset.json";
import shelfSyncThumb from "@/assets/project-shelfsync.jpg.asset.json";

/** WhatsApp number with country code, digits only (no +, spaces or dashes). */
export const WHATSAPP_NUMBER = "91XXXXXXXXXX";

/** Instagram username without the @. */
export const INSTAGRAM_USERNAME = "buildora_official";

/** Email address clients can write to. */
export const CONTACT_EMAIL = "your-email@example.com";

export const BRAND = {
  name: "BuilDora",
  tagline: "Explore. Build. Launch.",
  subtitle:
    "Your technical companion for building real-world Web & App projects, career readiness, and industry experience.",
  positioning: "Technical Mentorship, Prototyping & Guided Development",
  integrityNote:
    "BuilDora provides technical mentorship, prototyping and guided development. Students build, understand and present their own work — we do not sell ready-made assignments.",
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi BuilDora team, I'd like to know more about your services!";

export type ServiceId = "guided-projects" | "internship" | "resume";

export interface ServiceOption {
  name: string;
  description: string;
  note?: string;
}

export interface Service {
  id: ServiceId;
  title: string;
  shortTitle: string;
  audience: string;
  summary: string;
  optionsLabel: string;
  options: ServiceOption[];
}

export const SERVICES: Service[] = [
  {
    id: "guided-projects",
    title: "Guided Project Development (Web & App Development)",
    shortTitle: "Guided Project Development",
    audience: "For BCA, B.Tech and engineering students across colleges.",
    summary:
      "Build a working Web or App project with a mentor beside you — from idea and architecture to clean, explainable source code.",
    optionsLabel: "Choose your tier",
    options: [
      {
        name: "Tier 1: Code & Prototype Build (No PPT/Presentation)",
        description:
          "Guided development of the working Web/App project with clean source code.",
      },
      {
        name: "Tier 2: Build + PPT Presentation",
        description:
          "Working Web/App prototype plus a structured, presentation-ready slide deck.",
      },
      {
        name: "Tier 3: Complete Guided Package (Build + PPT + Manual Code Explanation)",
        description:
          "Full prototype, PPT deck, and 1-on-1 live code walkthrough & viva prep.",
        note: "Available Online or Offline, based on your preference",
      },
    ],
  },
  {
    id: "internship",
    title: "Industry Technical Internship Program (Partnered with Kalpa Supermarket)",
    shortTitle: "Industry Technical Internship Program",
    audience: "For students who want real-world exposure before placements.",
    summary:
      "Work on real technical tasks for a running retail business and earn experience you can stand behind in interviews.",
    optionsLabel: "What you get",
    options: [
      {
        name: "Real-world technical internship",
        description:
          "Hands-on technical work connected to day-to-day retail operations at our partner business.",
      },
      {
        name: "Verifiable work experience certificate",
        description:
          "Issued legally through our partner retail business, Kalpa Supermarket.",
      },
    ],
  },
  {
    id: "resume",
    title: "ATS-Friendly Resume & Profile Building",
    shortTitle: "ATS-Friendly Resume & Profile Building",
    audience: "For IT and non-IT students preparing for applications.",
    summary:
      "Resumes and online profiles that pass applicant tracking systems and clearly show what you have built.",
    optionsLabel: "Choose your track",
    options: [
      {
        name: "Non-IT Resume",
        description: "Clean, ATS-optimized resume tailored for non-technical roles.",
      },
      {
        name: "IT Resume — Track A (Build from Scratch)",
        description:
          "GitHub setup, LinkedIn optimization, project structuring, and ATS-friendly resume.",
      },
      {
        name: "IT Resume — Track B (Profile Enhancement)",
        description:
          "Refining existing accounts by adding projects, skills, GitHub/LinkedIn links, and optimizing into an ATS-friendly format.",
      },
    ],
  },
];

/** Options for the "Service Interested In" dropdown on the Contact page, grouped by service. */
export const INQUIRY_SERVICE_GROUPS: { label: string; options: string[] }[] = [
  {
    label: "Guided Project Development",
    options: [
      "Guided Project — Tier 1: Code & Prototype Build",
      "Guided Project — Tier 2: Build + PPT Presentation",
      "Guided Project — Tier 3: Complete Guided Package",
    ],
  },
  {
    label: "Internship",
    options: ["Industry Technical Internship Program (Kalpa Supermarket)"],
  },
  {
    label: "Resume & Profile Building",
    options: [
      "Non-IT Resume",
      "IT Resume — Track A (Build from Scratch)",
      "IT Resume — Track B (Profile Enhancement)",
    ],
  },
  { label: "Other", options: ["Not sure yet — need guidance"] },
];

export const PREFERRED_MODES = ["Online", "Offline", "Not Applicable"] as const;

export interface Project {
  title: string;
  description: string;
  type: "Web" | "App";
  stack: string[];
  thumbnail: string;
  liveDemoUrl: string;
  githubUrl: string;
}

/** Sample projects — replace titles, descriptions and both links with your real ones. */
export const PROJECTS: Project[] = [
  {
    title: "CampusCart",
    description:
      "A student marketplace for buying and selling books, notes and gadgets within a college campus.",
    type: "Web",
    stack: ["React", "Node.js", "MongoDB"],
    thumbnail: campusCartThumb.url,
    liveDemoUrl: "https://example.com/campuscart-demo",
    githubUrl: "https://github.com/your-github-username/campuscart",
  },
  {
    title: "AttendEase",
    description:
      "A mobile attendance app where faculty show a QR code and students check in within seconds.",
    type: "App",
    stack: ["Flutter", "Firebase"],
    thumbnail: attendEaseThumb.url,
    liveDemoUrl: "https://example.com/attendease-demo",
    githubUrl: "https://github.com/your-github-username/attendease",
  },
  {
    title: "ShelfSync",
    description:
      "An inventory and billing dashboard for a neighbourhood supermarket with low-stock alerts.",
    type: "Web",
    stack: ["React", "Express", "PostgreSQL"],
    thumbnail: shelfSyncThumb.url,
    liveDemoUrl: "https://example.com/shelfsync-demo",
    githubUrl: "https://github.com/your-github-username/shelfsync",
  },
];

export const TEAM = {
  founders: [
    {
      name: "Shree Harsha H L",
      initials: "SH",
      role: "Co-Founder & Technical Lead",
      focus: "Web & App architecture, development, and technical mentorship",
    },
    {
      name: "Sujanesh N G",
      initials: "SN",
      role: "Co-Founder & Operations Lead",
      focus:
        "Student coordination, Kalpa Supermarket internship partnerships, timelines & operations",
    },
  ],
  associates: { count: 1, label: "Technical Associate" },
} as const;
