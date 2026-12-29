import { Bot, Cloud, Code2, Server, Workflow } from "lucide-react";
import React from "react";

// ── Asset imports ─────────────────────────────────────────────────────────────
import prj1Image from "./assets/prj1.png";
import prj1S1 from "./assets/screenshot/prj1S1.jpg";
import prj1S2 from "./assets/screenshot/prj1S2.jpg";
import prj1S3 from "./assets/screenshot/prj1S3.jpg";
import prj1S4 from "./assets/screenshot/prj1S4.jpg";
import prj1S5 from "./assets/screenshot/prj1S5.jpg";
import prj1S7 from "./assets/screenshot/prj1S7.jpg";
import prj1S8 from "./assets/screenshot/prj1S8.jpg";


import CrescentLogo from "./assets/Crescent_logo.png"

import prj4Image from "./assets/prj4.jpg";
import prj4S1 from "./assets/screenshot/prj4S1.jpg";
import prj4S2 from "./assets/screenshot/prj4S2.jpg";
import prj4S3 from "./assets/screenshot/prj4S3.jpg";


import prj5Image from "./assets/prj5.jpg";
import prj5S1 from "./assets/screenshot/prj5S1.jpg";
import prj5S2 from "./assets/screenshot/prj5S2.jpg";
import prj5S3 from "./assets/screenshot/prj5S3.jpg";

import prj6Image from "./assets/prj6.png";
import prj6S1 from "./assets/screenshot/prj6S1.jpg";
import prj6S2 from "./assets/screenshot/prj6S2.jpg";
import prj6S3 from "./assets/screenshot/prj6S3.jpg";


import FastAPICertImg from "./assets/udemy-FastAPI.jpg";
import ChatbotCertImg from "./assets/udemy-Chatbot.jpg";
import MERNCertImg from "./assets/udemy-MERN.jpg";
import GoogleITAutomationCertImg from "./assets/coursera/google-it-automation-with-python.jpg";
import CourseraCrashCoursePythonImg from "./assets/coursera/crash-course-on-python.jpg";
import CourseraPythonOSImg from "./assets/coursera/using-python-to-interact-with-the-operating-system.jpg";
import CourseraGitGitHubImg from "./assets/coursera/introduction-to-git-and-github.jpg";
import CourseraTroubleshootingImg from "./assets/coursera/troubleshooting-and-debugging-techniques.jpg";
import CourseraConfigCloudImg from "./assets/coursera/configuration-management-and-the-cloud.jpg";
import CourseraAutomatingTasksImg from "./assets/coursera/automating-real-world-tasks-with-python.jpg";
import CourseraJobSearchAIImg from "./assets/coursera/accelerate-your-job-search-with-ai.jpg";
import LearnWithCommunitiesBanner from "./assets/google-cloud/learn-with-communities-mobile-banner.webp";
import GcpSpeechApiImg from "./assets/google-cloud/using-the-google-cloud-speech-api.png";
import GcpVisionApiImg from "./assets/google-cloud/analyze-images-with-the-cloud-vision-api.png";
import GcpAiStudioImg from "./assets/google-cloud/develop-ai-powered-prototypes-in-google-ai-studio.png";
import GcpSpeechLangImg from "./assets/google-cloud/implement-speech-and-language-solutions-with-pre-trained-apis.png";
import GcpFirstGeminiImg from "./assets/google-cloud/create-your-first-gemini-application.png";
import GcpIamRolesImg from "./assets/google-cloud/configure-service-accounts-and-iam-roles-for-google-cloud.png";
import GcpComputeBasicsImg from "./assets/google-cloud/the-basics-of-google-cloud-compute.png";
import IndustrIxThumbnail from "./assets/achievements/INDUSTRIX_1.jpg";
import IndustrIxPhoto2 from "./assets/achievements/INDUSTRIX_2.jpg";
import IndustrIxPhoto3 from "./assets/achievements/INDUSTRIX_3.jpg";
import IndustrIxPhoto4 from "./assets/achievements/INDUSTRIX_4.jpg";

import TECHCYCLE1 from "./assets/achievements/TECHCYCLE_1.jpg";
import TECHCYCLE2 from "./assets/achievements/TECHCYCLE_2.jpg";
import TECHCYCLE3 from "./assets/achievements/TECHCYCLE_3.jpg";
import TECHCYCLE4 from "./assets/achievements/TECHCYCLE_4.jpg";

import RESEARCH_ARENA_1 from "./assets/achievements/RESEARCH_ARENA_1.jpg";
import RESEARCH_ARENA_2 from "./assets/achievements/RESEARCH_ARENA_2.jpg";
import RESEARCH_ARENA_3 from "./assets/achievements/RESEARCH_ARENA_3.jpg";
import RESEARCH_ARENA_4 from "./assets/achievements/RESEARCH_ARENA_4.jpg";

// ─── PROJECTS ────────────────────────────────────────────────────────────────
export interface ProjectSkill {
  name: string;
  iconUrl: string;
}

const LOCAL_LOGOS = "/assets/logos/";

/**
 * Keeps legacy content entries compatible while ensuring the browser always
 * renders the checked-in copy of each logo instead of requesting a third-party
 * CDN at runtime.
 */
export function localLogoUrl(iconUrl: string): string {
  const fileByRemoteUrl: Record<string, string> = {
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg": "python-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg": "fastapi-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg": "react-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vite/vite-original.svg": "vite-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg": "pytorch-original.svg",
    "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/langchain-color.svg": "langchain-color.svg",
    "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/tavily-color.svg": "tavily-color.svg",
    "https://api.iconify.design/logos:google-drive.svg": "google-drive.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg": "mongodb-original.svg",
    "https://cdn.simpleicons.org/telegram": "telegram.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg": "google-original.svg",
    "https://cdn.simpleicons.org/n8n": "n8n.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg": "postgresql-original.svg",
    "https://api.iconify.design/logos:dropbox.svg": "dropbox.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg": "html5-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg": "css3-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg": "javascript-original.svg",
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg": "nodejs-original.svg",
    "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/google-gemini-icon.svg": "google-gemini.svg",
    "https://api.iconify.design/logos:openai-icon.svg": "openai-icon.svg",
    "https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/cog.svg": "cog.svg",
    "https://api.iconify.design/lucide:brain-circuit.svg": "brain-circuit.svg",
    "https://api.iconify.design/lucide:bot.svg": "bot.svg",
    "https://cdn.simpleicons.org/coursera": "coursera.svg",
    "https://cdn.qwiklabs.com/google-skills.png": "google-skills.png",
  };

  const fileName = fileByRemoteUrl[iconUrl.trim()];
  return fileName ? `${LOCAL_LOGOS}${fileName}` : iconUrl;
}

export interface Project {
  id: number;
  image: string;
  title: string;
  query: string;
  date: string;
  shortDesc: string;
  longDesc: string;
  github: string;
  live: string;
  telegram?: string;
  screenshots: string[];
  warning?: string;
  skills: ProjectSkill[];
}

export const projects: Project[] = [
  {
    id: 6,
    image: prj6Image,
    title: "ReWire Give Dead Electronics a Second-Life",
    query: "rewire-give-dead-electronics-a-second-life",
    date: "October 05, 2026",
    shortDesc:
      "ReWire is an AI-powered e-waste repurposing platform. Snap a photo or list your parts, and it identifies components, salvages old devices into reusable pieces, and matches them to feasible builds with a feasibility score, missing-parts list and waste-reduction estimate. **React + FastAPI + MobileNetV3 + Langchain.**",
    longDesc:
      "**ReWire** is an AI-powered platform that gives dead electronics a second life. Instead of treating old devices as trash, it shows students and makers what they can actually build from the parts they already have. Users list components or upload a photo, and a fine-tuned **MobileNetV3** model identifies them. Old devices are broken into salvageable parts, each marked working, unverified or defective. A deterministic, capability-aware engine then scores every project, flags missing parts, suggests compatible substitutes and estimates the e-waste diverted in grams. An optional AI mode adds live **Tavily research** and **Langchain** reranking. Built with **React, Vite, FastAPI and PyTorch**, with circuit breakers, rate limiting and structured logging.",
    github: "https://github.com/dhashwinkennedy/ReWire-Give-Dead-Electronics-a-Second-Life",
    live: "",
    telegram: "",

    // Replace with your own imported screenshot assets or URLs
    screenshots: [prj6S1, prj6S2, prj6S3],
    warning:
      "Hackathon prototype: the component dataset and the MobileNetV3 model are small and built for demo purposes only. Detection may misidentify parts, so always verify components manually before building.",
    skills: [
      {
        name: "Python",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "FastAPI",
        iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg"
      },
      {
        name: "React",
        iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
      },
      {
        name: "vite",
        iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vite/vite-original.svg"
      },
      {
        name: "PyTorch",
        iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg"
      }, {
        name: "LangChain",
        iconUrl: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/langchain-color.svg "
      }, {
        name: "Tavily",
        iconUrl: "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/tavily-color.svg"
      }
    ],
  },
  {
    id: 4,
    image: prj4Image,
    title: "Telegram Google Drive Uploader Bot",
    query: "telegram-google-drive-uploader-bot",
    date: "July 20, 2026",
    shortDesc:
      "Telegram Google Drive Bot is a full-stack automation project that lets users securely connect multiple Google Drive accounts and upload files directly from Telegram. It features OAuth 2.0 authentication, account management, custom destination folders, file renaming, and a FastAPI backend deployed to the cloud.",
    longDesc:
      "Built with **Python**, **FastAPI**, **MongoDB Atlas**, **Telegram Bot API**, and **Google Drive API**, this project enables users to securely upload files from Telegram directly to Google Drive. It supports multiple Google Drive accounts through **OAuth 2.0** authentication, allowing users to choose an account, rename files before upload, configure custom destination folders, and manage connected accounts—all from within Telegram. The backend implements automatic token refresh, HMAC-signed request validation, comprehensive logging, and robust error handling to ensure secure and reliable operations. The application is fully deployed using **Railway**, with both the FastAPI backend and Telegram bot hosted in the cloud for seamless access without any local setup.",
    github: "https://github.com/dhashwinkennedy/Google-Drive-Upload-Telegram-Bot",
    live: "",

    // Replace with your own imported screenshot assets or URLs
    screenshots: [prj4S1, prj4S2, prj4S3],
    warning:
      "",
    skills: [
      {
        name: "Python",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "FastAPI",
        iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg"
      },
      {
        name: "Google Drive API",
        iconUrl: "https://api.iconify.design/logos:google-drive.svg"
      },
      {
        name: "MongoDB",
        iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
      }, {
        name: "Telegram",
        iconUrl: "https://cdn.simpleicons.org/telegram"
      }, {
        name: "Google OAUTH 2.0",
        iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
      }
    ],
  },
  {
    id: 5,
    image: prj5Image,
    title: "Telegram Dropbox Uploader Bot",
    query: "telegram-Dropbox-uploader-bot",
    date: "July 23, 2026",
    shortDesc:
      "A production-ready Telegram to Dropbox automation bot built using n8n, JavaScript, Telegram Bot API, Dropbox API and PostgreSQL. It enables users to securely connect multiple Dropbox accounts via OAuth 2.0, upload files directly from Telegram, manage linked accounts, and automate cloud file transfers through a scalable low-code workflow.",
    longDesc:
      "Telegram to Dropbox Upload Bot is a production-ready automation solution built using **n8n**, **JavaScript**, **Telegram Bot API**, **Dropbox API**, **PostgreSQL**,. It enables users to securely connect multiple Dropbox accounts using **OAuth 2.0**, manage linked accounts, and upload files directly from Telegram to their preferred Dropbox. The project features automatic access token refresh, interactive inline keyboards, persistent account management,, and a modular workflow design separating authentication and file upload logic. By combining low-code automation with custom JavaScript, this project demonstrates how scalable workflow automation and real-world API integrations can be implemented efficiently while maintaining flexibility, security, and a clean architecture suitable for production deployment.",
    github: "https://github.com/dhashwinkennedy/Telegram-Dropbox-Bot-n8n",
    live: "",

    // Replace with your own imported screenshot assets or URLs
    screenshots: [prj5S1, prj5S2, prj5S3],
    warning: "",
    skills: [
      {
        name: "n8n",
        iconUrl:
          "https://cdn.simpleicons.org/n8n",
      },
      {
        name: "PostgreSQL",
        iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"
      },
      {
        name: "Dropbox API",
        iconUrl: "https://api.iconify.design/logos:dropbox.svg"
      }, {
        name: "Telegram",
        iconUrl: "https://cdn.simpleicons.org/telegram"
      }
    ],
  },
  {
    id: 1,
    image: prj1Image,
    title: "Ecommerce Electronics Website",
    query: "ecommerce-electronics-website",
    date: "March 27, 2026",
    shortDesc:
      "A full-stack ecommerce platform built using the MERN stack, featuring product listing, cart, orders, user profiles, and wishlist functionality.",
    longDesc:
      "This project is a full-stack ecommerce application built using the MERN stack, integrating **MongoDB**, **Express.js**, **React**, and **Node.js**. It enables users to browse products, add items to a cart, manage wishlists, and place orders through a smooth and responsive interface. The application includes secure authentication, user profile management, and order tracking features. The backend is powered by RESTful APIs for efficient data handling, while MongoDB manages product, user, and order data. This project highlights end-to-end development, combining modern frontend design with robust backend functionality to deliver a scalable ecommerce experience.",
    github: "https://github.com/dhashwinkennedy/Ecommerce-Electronics-Website",
    live: "",
    // Replace with your own imported screenshot assets or URLs
    screenshots: [prj1S1, prj1S2, prj1S3, prj1S4, prj1S5, prj1S7, prj1S8],
    warning:
      "The current UI is optimized specifically for a 1900×870 viewport and is not yet fully responsive across all device breakpoints. Additionally, the integrated database currently contains a limited sample set of products for demonstration purposes.",
    skills: [
      {
        name: "HTML",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "React",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "MongoDB",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "Node.js",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      { name: "Express.js", iconUrl: "" },
    ],
  },

  // Add more projects here — just import the image at the top and set image: yourImport
];

// ─── ACHIEVEMENTS ────────────────────────────────────────────────────────────
export interface AchievementLink {
  label: string;
  url: string;
  type?: "github" | "live" | "external";
}

export interface AchievementMember {
  name: string;
  /** Optional profile, portfolio, or social link. Rendered as a hyperlink when set. */
  url?: string;
}

export interface AchievementGithub {
  repoName: string;
  description?: string;
  url: string;
}

export interface Achievement {
  id: string;
  title: string;
  /**
   * Final placement in the event. 1, 2 and 3 render as Winner / Runner-up /
   * Second Runner-up badges; higher ranks keep a neutral badge (e.g. "#4").
   */
  rank?: number;
  /** Custom placement tag e.g. "Winner", "Runner", "Second-Runner", "#4". */
  tag?: string;
  thumbnail?: string;
  shortDescription: string;
  longDescription?: string;
  images?: string[];
  links?: AchievementLink[];
  /** Optional GitHub repository link with repo name and 1-line description */
  github?: AchievementGithub;
  /**
   * Event details shown above the description. Every field is optional and
   * event-agnostic — hackathon, competition, conference, workshop or meetup.
   * Rows without a value are skipped automatically.
   */
  eventName?: string;
  organizedBy?: string;
  date?: string;
  place?: string;
  /** Shown under the event details. Team members are optional too. */
  teamName?: string;
  teamMembers?: AchievementMember[];
}

export const achievements: Achievement[] = [
  {
    id: "industrix-hackathon",
    title: "First Place — INDUSTRIX Hackathon",
    rank: 1,
    tag: "Winner",
    thumbnail: IndustrIxThumbnail,
    shortDescription:
      "Secured **1st Place** at INDUSTRIX 2026, an ASME-organized National-Level Hackathon.",
    eventName: "INDUSTRIX'26",
    organizedBy:
      "ASME BSACIST Student Section, in association with the Department of Mechanical Engineering",
    date: "November 12, 2026",
    place: "B.S. Abdur Rahman Crescent Institute of Science and Technology",
    teamName: "AxiomX",
    github: {
      repoName: "TraceCarbon",
      description: "An AI-assisted Scope 3 emissions management platform for supplier data collection, carbon footprint calculations, and sustainability analytics.",
      url: "https://github.com/dhashwinkennedy/TraceCarbon",
    },
    teamMembers: [

      // { name: "Teammate Name" },
      { name: "K Amina Shadin", url: "https://www.linkedin.com/in/k-amina-shadin-629126429/" },
      { name: "Shahana Begum", url: "https://www.linkedin.com/in/shahana-begum-163487444/" },
      { name: "Mubasheer" },

    ],
    longDescription:
      `**TraceCarbon | INDUSTRIX 2026 – 1st Place Winner**

Developed an AI-assisted Scope 3 Supplier Emissions Management Platform that enables manufacturers to collect, validate and calculate supplier carbon emissions using Product-Factor, Activity-Based and Spend-Based methodologies.

Features supplier management, automated data mapping, emissions analytics and carbon reduction recommendations.

**Achievement:** Secured 1st Place at INDUSTRIX – ASME National-Level Hackathon 2026.`,
    images: [
      IndustrIxPhoto2,
      IndustrIxPhoto3,
      IndustrIxPhoto4,
    ],
  }, {
    id: "techcycle-hackathon",
    title: "Second Place — TECHCYCLE Hackathon",
    rank: 2,
    tag: "Runner-up",
    thumbnail: TECHCYCLE1,
    shortDescription:
      "Secured **2nd Place** in the E-Waste Hackathon at TECHCYCLE 2026, organised by B.S. Abdur Rahman Crescent Institute of Science and Technology in association with IDREA.",
    eventName: "TECHCYCLE'26",
    organizedBy:
      "Organised by the Department of Electrical and Electronics Engineering, B.S. Abdur Rahman Crescent Institute of Science and Technology, in association with the International Decarbonization and Renewable Energy Association (IDREA).",
    date: "October 29, 2026",
    place: "B.S. Abdur Rahman Crescent Institute of Science and Technology",
    teamName: "AxiomX",
    github: {
      repoName: "Techcycle route simulator",
      description: "A simulation-based e-waste collection and transportation optimisation system featuring multi-facility assignment, capacity-aware fleet management, route planning and sustainability metrics.",
      url: "https://github.com/dhashwinkennedy/techcycle-route-simulator",
    },
    teamMembers: [

      // { name: "Teammate Name" },
      { name: "Fahima S", url: "https://www.linkedin.com/in/fahima-s-0b2b3443a/" },
      { name: "Mariam Fathima Imran" },
      { name: "Tharun D" },

    ],
    longDescription:
      `**2nd Place – TECHCYCLE 2026 E-Waste Hackathon** 🏆

Secured 2nd place at TECHCYCLE 2026, organised by B.S. Abdur Rahman Crescent Institute of Science and Technology in association with IDREA.

Developed an e-waste collection and transportation route optimisation prototype within 2.5 hours.

Implemented a simulation-based, multi-depot routing approach with automatic pickup-point assignment, rule-based collection prioritisation using storage utilisation and waiting time, and vehicle capacity management considering both weight (kg) and volume (m³). Evaluated route efficiency against a nearest-next baseline using estimated travel distances, operating time, fuel cost and CO₂ emissions.`,
    images: [
      TECHCYCLE1,
      TECHCYCLE2,
      TECHCYCLE3,
      TECHCYCLE4
    ],
  },
  {
    id: "research-arena-2026",
    title: "Third Place — RESEARCH ARENA 2026",
    rank: 3,
    tag: "Second Runner-up",
    thumbnail: RESEARCH_ARENA_1,
    shortDescription:
      "Secured **3rd Place** at Research Arena 2026, organised by the Office of Student Affairs, B.S. Abdur Rahman Crescent Institute of Science and Technology.",
    eventName: "Research Arena 2026",
    organizedBy:
      "Office of Student Affairs, B.S. Abdur Rahman Crescent Institute of Science and Technology",
    date: "October 22–23, 2026",
    place: "B.S. Abdur Rahman Crescent Institute of Science and Technology",
    teamMembers: [
      {
        name: "Kathirselvan T",
        url: "https://www.linkedin.com/in/kathirselvan-t/",
      },
      {
        name: "Faisal Ahmed",
        url: "https://www.linkedin.com/in/faisal-ahmed-391451427/",
      },
      { name: "Mohammed Fahad A" },
    ],
    longDescription:
      `**3rd Place – Research Arena 2026**

Secured **3rd Place** at Research Arena 2026, organised by the Office of Student Affairs, B.S. Abdur Rahman Crescent Institute of Science and Technology.

Presented our project, **"Beyond Benchmark Scores: Towards Reliable and Trustworthy AI Agents"**, focusing on improving AI agent reliability through evidence validation and responsible decision-making.

Built the Research Arena Evaluation Platform to manage JSON/JSONL datasets, configure LLM backends, and run isolated single-condition or paired Baseline vs. EGAL experiments with frozen configuration preservation, provenance isolation, and automated evaluation analytics.`,
    images: [
      RESEARCH_ARENA_1,
      RESEARCH_ARENA_3,
      RESEARCH_ARENA_4,
      RESEARCH_ARENA_2,
    ],
  },
];

// ─── SKILLS (Skills tab) ──────────────────────────────────────────────────────
export const skills = [
  {
    category: "Languages",
    items: [
      "Python",
      "JavaScript",
      "TypeScript",
      "SQL",
      "HTML5",
      "CSS3",
      "Bash / Shell",
    ],
    icon: React.createElement(Code2, { size: 20 }),
  },
  {
    category: "AI & Machine Learning",
    items: [
      "Google Gemini API",
      "OpenAI API",
      "Google AI Studio",
      "LangChain",
      "Tavily Search",
      "PyTorch (MobileNetV3)",
      "Cloud Vision API",
      "Speech-to-Text API",
    ],
    icon: React.createElement(Bot, { size: 20 }),
  },
  {
    category: "Automation & APIs",
    items: [
      "Telegram Bot API",
      "Google Drive API",
      "Dropbox API",
      "Meta Graph API",
      "OAuth 2.0",
      "Webhooks",
      "Pillow",
    ],
    icon: React.createElement(Workflow, { size: 20 }),
  },
  {
    category: "Backend & Databases",
    items: [
      "FastAPI",
      "Node.js",
      "Express.js",
      "REST APIs",
      "SQLAlchemy",
      "PostgreSQL",
      "MongoDB",
    ],
    icon: React.createElement(Server, { size: 20 }),
  },
  {
    category: "Cloud & Tools",
    items: [
      "Google Cloud (Compute Engine, IAM)",
      "Git & GitHub",
      "Cloudinary",
      "Linux / OS Automation",
    ],
    icon: React.createElement(Cloud, { size: 20 }),
  },
];

// ─── EDUCATION ────────────────────────────────────────────────────────────
export interface Education {
  logo: string;
  institute: string;
  field: string;
  duration: string;
}

export const education: Education[] = [
  {
    logo: CrescentLogo,
    institute: "B. S. Abdur Rahman Crescent Institute of Science and Technology",
    field: "Bachelor of Technology, Computer Science Engineering",
    duration: "2026 — 2030",
  },
];

// ─── CERTIFICATES ─────────────────────────────────────────────────────────────
export interface CertificateSkill {
  name: string;
  iconUrl: string;
}

export interface SubCertificate {
  id: string;
  image: string;
  title: string;
  date: string;
  issuer?: string;
  /** Optional type label (e.g. "Skill Badge · Introductory" or "Completion Badge"). */
  badgeType?: string;
  verifyLink: string;
}

export interface Certificate {
  id: number;
  image: string;
  imageClass: string;
  title: string;
  date: string;
  description: string;
  issuer: string;
  verifyLink: string;
  /** Optional button label override (defaults to "Verify Certificate"). */
  verifyLabel?: string;
  /** When true, hides the main verify button and right-aligns the expand toggle. */
  hideVerifyButton?: boolean;
  skills: CertificateSkill[];
  /** Optional badge label for multi-course credentials (e.g. "Professional Certificate"). */
  badge?: string;
  /** Optional visual theme for grouped credentials. */
  theme?: "coursera" | "google";
  /** Optional provider logo URL (remapped to a local copy via `localLogoUrl`). */
  providerLogo?: string;
  /** When true, renders `providerLogo` as a standalone wordmark without duplicate text. */
  providerLogoOnly?: boolean;
  /** Optional provider display name (shown alongside `providerLogo` when set). */
  providerName?: string;
  /** Optional unit wording for the count badge (defaults to Course / Courses). */
  unitLabel?: { singular: string; plural: string };
  /** Optional dropdown toggle and panel heading wording overrides. */
  toggleLabels?: { show: string; hide: string; heading: string };
  /** Optional list of individual course certificates or badges included inside this credential. */
  courses?: SubCertificate[];
}

export const certificates: Certificate[] = [
  {
    id: 10,
    image: LearnWithCommunitiesBanner,
    imageClass: "google-cloud",
    title: "Google Cloud: Learn with Communities",
    date: "December 24, 2026",
    badge: "Study Jam",
    theme: "google",
    providerLogo: "https://cdn.qwiklabs.com/google-skills.png",
    providerLogoOnly: true,
    providerName: "Google Skills",
    unitLabel: { singular: "Badge", plural: "Badges" },
    toggleLabels: {
      show: "View 7 Badges",
      hide: "Hide Badges",
      heading: "Earned Badges (7)",
    },
    verifyLabel: "View Google Skills Profile",
    hideVerifyButton: true,
    description:
      "Participated in Google Cloud: Learn with Communities 2026, a hands-on student study jam on Google Skills. Completed guided labs across Cloud Compute, IAM & Security, Speech-to-Text, Cloud Vision, Google AI Studio, and Gemini applications, earning 6 Skill Badges and 1 Completion Badge.",
    issuer: "Google Cloud (via Google Skills & Unstop)",
    verifyLink:
      "https://www.skills.google/public_profiles/24bb8418-9b45-4499-a5ab-f9121a2345e0",
    skills: [
      {
        name: "Google Cloud",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg",
      },
      {
        name: "Gemini",
        iconUrl:
          "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/google-gemini-icon.svg",
      },
      { name: "Cloud Vision API", iconUrl: "" },
      { name: "Speech-to-Text API", iconUrl: "" },
      { name: "Google AI Studio", iconUrl: "" },
      { name: "IAM & Compute Engine", iconUrl: "" },
    ],
    courses: [
      {
        id: "using-the-google-cloud-speech-api",
        image: GcpSpeechApiImg,
        title: "Using the Google Cloud Speech API",
        date: "December 24, 2026",
        issuer: "Google Cloud",
        badgeType: "Skill Badge · Introductory",
        verifyLink:
          "https://www.skills.google/public_profiles/24bb8418-9b45-4499-a5ab-f9121a2345e0/badges/30582910",
      },
      {
        id: "analyze-images-with-the-cloud-vision-api",
        image: GcpVisionApiImg,
        title: "Analyze Images with the Cloud Vision API",
        date: "December 24, 2026",
        issuer: "Google Cloud",
        badgeType: "Skill Badge · Introductory",
        verifyLink:
          "https://www.skills.google/public_profiles/24bb8418-9b45-4499-a5ab-f9121a2345e0/badges/30581431",
      },
      {
        id: "develop-ai-powered-prototypes-in-google-ai-studio",
        image: GcpAiStudioImg,
        title: "Develop AI-powered Prototypes in Google AI Studio",
        date: "December 24, 2026",
        issuer: "Google Cloud",
        badgeType: "Skill Badge · Introductory",
        verifyLink:
          "https://www.skills.google/public_profiles/24bb8418-9b45-4499-a5ab-f9121a2345e0/badges/30576763",
      },
      {
        id: "implement-speech-and-language-solutions-with-pre-trained-apis",
        image: GcpSpeechLangImg,
        title: "Implement Speech and Language Solutions with Pre-trained APIs",
        date: "December 22, 2026",
        issuer: "Google Cloud",
        badgeType: "Skill Badge · Introductory",
        verifyLink:
          "https://www.skills.google/public_profiles/24bb8418-9b45-4499-a5ab-f9121a2345e0/badges/30533705",
      },
      {
        id: "create-your-first-gemini-application",
        image: GcpFirstGeminiImg,
        title: "Create Your First Gemini Application",
        date: "December 22, 2026",
        issuer: "Google Cloud",
        badgeType: "Completion Badge",
        verifyLink:
          "https://www.skills.google/public_profiles/24bb8418-9b45-4499-a5ab-f9121a2345e0/badges/30533388",
      },
      {
        id: "configure-service-accounts-and-iam-roles-for-google-cloud",
        image: GcpIamRolesImg,
        title: "Configure Service Accounts and IAM Roles for Google Cloud",
        date: "December 22, 2026",
        issuer: "Google Cloud",
        badgeType: "Skill Badge · Introductory",
        verifyLink:
          "https://www.skills.google/public_profiles/24bb8418-9b45-4499-a5ab-f9121a2345e0/badges/30519664",
      },
      {
        id: "the-basics-of-google-cloud-compute",
        image: GcpComputeBasicsImg,
        title: "The Basics of Google Cloud Compute",
        date: "December 22, 2026",
        issuer: "Google Cloud",
        badgeType: "Skill Badge · Introductory",
        verifyLink:
          "https://www.skills.google/public_profiles/24bb8418-9b45-4499-a5ab-f9121a2345e0/badges/30510122",
      },
    ],
  },
  {
    id: 9,
    image: GoogleITAutomationCertImg,
    imageClass: "coursera",
    title: "Google IT Automation with Python",
    date: "December 19, 2026",
    badge: "Professional Certificate",
    theme: "coursera",
    providerLogo: "https://cdn.simpleicons.org/coursera",
    providerName: "Coursera",
    description:
      "Completed Google's 7-course Professional Certificate covering Python programming, OS interaction, Git & GitHub, troubleshooting and debugging, configuration management, cloud automation, and real-world IT automation workflows.",
    issuer: "Google (via Coursera)",
    verifyLink:
      "https://www.coursera.org/account/accomplishments/specialization/PB7J48VNRFO2",
    skills: [
      {
        name: "Python",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "Automation",
        iconUrl:
          "https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/cog.svg",
      },
      { name: "Git & GitHub", iconUrl: "" },
      { name: "Debugging", iconUrl: "" },
      { name: "Configuration Management", iconUrl: "" },
      { name: "Cloud", iconUrl: "" },
    ],
    courses: [
      {
        id: "crash-course-on-python",
        image: CourseraCrashCoursePythonImg,
        title: "Crash Course on Python",
        date: "August 23, 2026",
        issuer: "Google",
        verifyLink:
          "https://www.coursera.org/account/accomplishments/verify/06ESWH5ARDJT",
      },
      {
        id: "using-python-to-interact-with-the-operating-system",
        image: CourseraPythonOSImg,
        title: "Using Python to Interact with the Operating System",
        date: "November 2, 2026",
        issuer: "Google",
        verifyLink:
          "https://www.coursera.org/account/accomplishments/verify/YGE9AYX0LAW7",
      },
      {
        id: "introduction-to-git-and-github",
        image: CourseraGitGitHubImg,
        title: "Introduction to Git and GitHub",
        date: "November 2, 2026",
        issuer: "Google",
        verifyLink:
          "https://www.coursera.org/account/accomplishments/verify/R6IU4OEZ3YRV",
      },
      {
        id: "troubleshooting-and-debugging-techniques",
        image: CourseraTroubleshootingImg,
        title: "Troubleshooting and Debugging Techniques",
        date: "November 24, 2026",
        issuer: "Google",
        verifyLink:
          "https://www.coursera.org/account/accomplishments/verify/OPQUFTEUUVTM",
      },
      {
        id: "configuration-management-and-the-cloud",
        image: CourseraConfigCloudImg,
        title: "Configuration Management and the Cloud",
        date: "December 13, 2026",
        issuer: "Google",
        verifyLink:
          "https://www.coursera.org/account/accomplishments/verify/54C4XIZP4CBQ",
      },
      {
        id: "automating-real-world-tasks-with-python",
        image: CourseraAutomatingTasksImg,
        title: "Automating Real-World Tasks with Python",
        date: "December 19, 2026",
        issuer: "Google",
        verifyLink:
          "https://www.coursera.org/account/accomplishments/verify/6HDIW28J3XR0",
      },
      {
        id: "accelerate-your-job-search-with-ai",
        image: CourseraJobSearchAIImg,
        title: "Accelerate Your Job Search with AI",
        date: "December 19, 2026",
        issuer: "Google",
        verifyLink:
          "https://www.coursera.org/account/accomplishments/verify/XZYUE4S0KJ0D",
      },
    ],
  },
  {
    id: 1,
    image: FastAPICertImg,
    imageClass: "udemy",
    title: "FastAPI - The Complete Course 2026 (Beginner + Advanced)",
    date: "July 12, 2026",
    description:
      "Completed a comprehensive FastAPI course covering REST APIs, JWT authentication, SQLAlchemy, testing, and deployment.",
    issuer: "Udemy",
    verifyLink:
      "https://www.udemy.com/certificate/UC-ca8759c7-95ed-40cb-ab4a-bec8b748bb31/",
    skills: [
      {
        name: "Python",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "FastAPI",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
      },


    ],

  }, {
    id: 8,
    image: ChatbotCertImg,
    imageClass: "udemy",
    title: "Chatbot - The Development Guide 2026 (Beginner + Advanced)",
    date: "July 15, 2026",
    description:
      "Completed an in-depth chatbot development course covering AI chatbots, integrations, automation workflows, and real-world implementations.",
    issuer: "Udemy",
    verifyLink:
      "https://www.udemy.com/certificate/UC-9468820e-13a0-4e28-914a-a4b7d3776838/",
    skills: [
      {
        name: "Python",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      },
      {
        name: "FastAPI",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
      },
      {
        name: "OpenAI API",
        iconUrl: "https://api.iconify.design/logos:openai-icon.svg"
      }


    ],

  },
  {
    id: 3,
    image: MERNCertImg,
    imageClass: "udemy",
    title: "React, NodeJS, Express & MongoDB - The MERN Fullstack Guide",
    date: "September 13, 2025",
    description:
      "Completed a full-stack development course using the MERN stack, covering React, Node.js, Express, and MongoDB.",
    issuer: "Udemy",
    verifyLink:
      "https://www.udemy.com/certificate/UC-5382b3b3-b0c3-442e-b413-1e08e4a054dd/",
    skills: [
      {
        name: "HTML",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "React",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "MongoDB",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "Node.js",
        iconUrl:
          "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      { name: "Express.js", iconUrl: "" },
    ],
  },
  // Add more certificates here — import the image at the top and set image: yourImport
];

export const aboutMe = {
  tagline:
    `**I am a B.Tech Computer Science and Engineering student at B.S. Abdur Rahman Crescent Institute of Science and Technology, passionate about building practical software solutions and continuously expanding my knowledge in modern technologies.**`,
  description:
    `My primary interests lie in **Python Automation, AI Chatbot Development, Backend Development, and AI Workflow Automation**. I enjoy designing scalable automation systems, integrating third-party APIs, and developing real-world applications that solve practical problems. Alongside automation, I have experience building full-stack web applications with the **MERN stack** and Low Code Automations like **n8n**, developing REST APIs, and deploying cloud-based applications.

I am driven by a hands-on learning approach, where every project helps me strengthen my problem-solving skills and deepen my understanding of software engineering principles. I also have a strong interest in **Artificial Intelligence, Cybersecurity, Cloud Computing, and DevOps,** and I actively explore these domains to stay aligned with emerging technologies.

I am always eager to collaborate on meaningful projects, contribute to innovative solutions, and gain real-world experience while continuously growing as a software developer and automation engineer. My goal is to build reliable, scalable, and impactful software that delivers real value to users.`,
  coreFocus: [
    {
      name: "Automation",
      iconUrl:
        "https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/cog.svg",
    },
    {
      name: "AI Workflows",
      iconUrl:
        "https://api.iconify.design/lucide:brain-circuit.svg",
    },
    {
      name: "AI Chatbots",
      iconUrl:
        "https://api.iconify.design/lucide:bot.svg",
    },
  ],
  areasOfInterest: [
    {
      name: "DevOps",
      iconUrl: "",
    },
    {
      name: "Artificial Intelligence",
      iconUrl: "",
    },
    {
      name: "Cybersecurity",
      iconUrl: "",
    },
    {
      name: "Machine Learning",
      iconUrl: "",
    },
  ],
  closing:
    "I enjoy solving problems and ensure I complete what I start with dedication and consistency. I'm open to opportunities where I can learn, contribute, and grow as a developer.",
};
