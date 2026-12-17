/**
 * All redigerbar text och media på ett ställe.
 * Komponenterna innehåller ingen copy – ändra allt här.
 */
import cirionVideo from "../assets/Cirion.mp4";
import ekqvistImage from "../assets/EQV.png";
import inspectionImage from "../assets/dev.png";
import kpiImage from "../assets/Ipad.png";

export const PROFILE = {
  firstName: "Anna",
  lastName: "Döhmers",
  role: "Product Engineer · AI",
  intro:
    "Product Engineer with a background in communication, PR, and entrepreneurship — thriving where creativity, technology, and business development meet.",
  email: "anna.dohmers@gmail.com",
  phone: { label: "+46 70 406 62 44", href: "tel:+46704066244" },
  links: [ ],
};

export const NAV = {
  links: [
    { label: "work", href: "#work" },
    { label: "about", href: "#about" },
    { label: "contact", href: "#contact" },
  ],
};

export const HERO = {
  scrollHint: "Scroll ↓   01 Work · 02 About · 03 Contact",
};

export const WORK = {
  title: "Selected work",
};

export const CASE_STUDY_SECTIONS = [
  { key: "problem", label: "Problem" },
  { key: "process", label: "Process" },
  { key: "solution", label: "Solution" },
];

export const PROJECTS = [
  {
    title: "Cirion",
    category: "Brand, UX/UI & Web",
    year: "2026",
    headline:
      "A clear, trustworthy web experience built to guide business owners straight to the right service.",
    desc: "End-to-end brand identity, UX/UI design, and React website created for a business brokerage—replacing a cluttered site with intuitive navigation and clear paths to contact.",
    outcome: null,
    stack: "FIGMA • REACT • CSS",
    media: cirionVideo,
    href: null,
    caseStudy: {
      problem:
        "The previous website was overcrowded with too many tabs and dense information, causing key calls-to-action to get lost in the visual noise and making it hard for visitors to navigate the offering.",
      process:
        "Created a cohesive brand identity alongside a stripped-back site structure in Figma—consolidating redundant tabs into a clear navigation hierarchy and giving every service room to breathe.",
      solution:
        "Designed and built a fast, responsive React website with clear service descriptions, prominent CTAs, and a straightforward contact form that drives qualified inquiries.",
    },
  },
  {
    title: "Production App",
    category: "Fullstack & UX",
    year: "2026",
    headline:
      "Replacing multi-step SAP workflows with a fast, single-view app for production teams.",
    desc: "Designed and developed a production management interface that brings order status, progress, and stock visibility together in fewer clicks.",
    outcome: null,
    stack: "FIGMA • REACT • TAILWIND • NODE.JS • SAP ODATA • CLOUD FOUNDRY",
    media: inspectionImage,
    href: null,
    caseStudy: {
      problem:
        "Completing routine tasks in SAP required far too many steps and clicks, making it slow for shop-floor staff and production leads to check stock levels or see whether orders were released, in progress, or completed.",
      process:
        "Mapped daily shop-floor workflows in Figma and grouped everything into one clear hierarchy—surfacing live order counts at the top with instant filtering across work centers, quality inspections, and order progress below.",
      solution:
        "Built and deployed a fast React and Tailwind application connected to SAP OData on Cloud Foundry, saving production management significant time through fewer clicks and immediate access to key data.",
    },
  },
  {
    title: "KPI Dashboard",
    category: "Fullstack & UX",
    year: "2025",
    headline:
      "A real-time dashboard that puts the key numbers in one view.",
    desc: "KPI dashboard for a supplier portal showing purchase orders, new supplier invoices, overdue invoices and purchase value over time, updated in real time.",
    outcome: null,
    stack: "UX/UI • NEPTUNE DXP • SAP ODATA • JAVASCRIPT • CSS",
    media: kpiImage,
    href: null,
    caseStudy: {
      problem:
        "The portal needed a way to show key figures, such as purchase orders and new supplier invoices, in real time and at a glance.",
      process:
        "Organised the dashboard by priority: headline KPIs as cards at the top, overdue invoices grouped by age below, and a 12-month trend chart for context.",
      solution:
        "Designed and built the dashboard in Neptune DXP with JavaScript and custom CSS, connected to SAP data through OData.",
    },
  },
  {
    title: "Furniture Studio",
    category: "UX/UI & Web",
    year: "2025",
    headline:
      "A minimal portfolio that lets the furniture lead and makes requesting a quote simple.",
    desc: "Portfolio website with a built-in quote request flow for a furniture designer, designed and built end to end.",
    outcome: null,
    stack: "UX/UI • TYPESCRIPT • REACT • CSS",
    media: ekqvistImage,
    href: null,
    caseStudy: {
      problem:
        "A furniture maker’s work is hard to appreciate through a screen. Generic templates make handcrafted pieces look mass-produced, and clunky inquiry forms put people off before they ever ask for a quote.",
      process:
        "Kept the interface minimal so the furniture does the talking: restrained typography, generous whitespace and one clear message per screen.",
      solution:
        "A calm portfolio with a straightforward quote request flow, designed and built in React and TypeScript.",
    },
  },

];


export const ABOUT = {
  label: "About",
  statement: {
    lead: ["From bending neon", "to writing code."],
    highlights: ["neon", "code"],
  },
  body: [
    "I’ve always been drawn to the intersection of people, technology, and business — whether that meant making neon signs, working in PR, or building digital products. The core has always been the same: understanding people, telling a compelling story, and creating real business value.",
    "Today, I build digital products with a focus on usability, flow, and clarity, while continuously exploring the possibilities of AI-driven workflows and intelligent product features.",
  ],
  portraitAlt: "Portrait of Anna Döhmers",
  facts: [
    {
      label: "Design & CMS",
      value: "UX/UI · Figma · Adobe Creative Tools · WordPress · WCAG",
    },
    {
      label: "Frontend",
      value: "React · Next.js · TypeScript · JavaScript · HTML5 · CSS/SCSS/Tailwind",
    },
    {
      label: "Backend",
      value: "Node.js · Express · Python · REST APIs · SAP OData · MongoDB · SQL",
    },
    {
      label: "AI & Automation",
      value: "AI Agents · LLMs · Prompt Engineering · n8n · Make",
    },
    {
      label: "Tools & Deployment",
      value: "Git/GitHub · Cypress & Jest · Postman · Vercel · Cloud Foundry",
    },
  ],
};


export const FOOTER = {
  label: "Contact",
  headline: { lead: "Let’s ", accent: "talk." },
};
