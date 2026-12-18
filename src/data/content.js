/**
 * All redigerbar text och media på ett ställe.
 * Komponenterna innehåller ingen copy – ändra allt här.
 */
import cirionVideo from "../assets/Cirion.mp4";
import ekImage from "../assets/EQV.png";

import neonGallery from "../assets/neon-gallery.jpeg";
import neonLaPresse from "../assets/la-presse.png";
import neonYellow from "../assets/yellow-neon.png";
import annaBio from "../assets/anna-bio.png";
import sidlee from "../assets/sidlee.png";
import long from "../assets/long.png";
import creve from "../assets/creve.png";

import sauge from "../assets/sauge.png";
import leo from "../assets/leo.png";

import montrealGrid from "../assets/steph-ig.png";
import gimbertkutcher from "../assets/gimbertkutcher.png";
import leon from "../assets/leon.png";
import paro from "../assets/paro.png";
import miami from "../assets/miami.png";
import design from "../assets/design.png";

import wechange1 from "../assets/wechange1.png";
import wechange2 from "../assets/wechange2.png";
import wechange3 from "../assets/wechange3.png";
import wechange4 from "../assets/wechange4.png";
import change from "../assets/change.png";

import fitbitPress from "../assets/fitbit-pr.png";
import fitbit from "../assets/fitbit-pr-2.png";
import bosehead from "../assets/bose-1.png";
import bosephones from "../assets/bose-2.png";


import stack1 from "../assets/stack1.png";
import stack2 from "../assets/stack2.png";
import stack3 from "../assets/stack3.png";
import stackMary from "../assets/Mary.png";
import stackSavour from "../assets/savour.png";

export const PROFILE = {
  firstName: "Anna",
  lastName: "Döhmers",
  role: "CREATIVE · BRAND & CONTENT",
  introLead: "Creative working across words, visuals, code",
  introItalic: "— and the spaces in between.",
  introBody:
    "With a background in PR, journalism, and entrepreneurship, I thrive where storytelling, visual identity, and culture meet.",
  email: "anna.dohmers@gmail.com",
  phone: { label: "+46 70 406 62 44", href: "tel:+46704066244" },
  links: [],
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

export const PROJECTS = [
  {
    title: "GIM BERT & Gimbert Kutscher",
    category: "Content & Social Strategy",
    year: "2024 – Present",
    headline:
      "Curating an editorial social presence that bridges contemporary art, object design, and functionality.",
    desc: "Ongoing social media management and creative direction for Montreal-based artists and designers Stéphane Gimbert and Chantal Kutcher across both GIM BERT and Gimbert Kutscher—balancing sculptural lighting, architectural works, and studio process with international exhibitions in Montreal, France, and Miami.",
    outcome: null,
    stack: "CONTENT STRATEGY • VISUAL CURATION • COPYWRITING • SOCIAL MEDIA",
    media: [
      { src: montrealGrid, className: "max-h-[470px] w-auto" },
      { src: gimbertkutcher, className: "max-h-[470px] w-auto" },
      { src: leon, className: "max-h-[470px] w-auto" },
      { src: paro, className: "max-h-[470px] w-auto" },
      { src: miami, className: "max-h-[450px] w-auto" },
      { src: design, className: "max-h-[470px] w-auto" },
    ],
    stageClass: "h-[480px]",
    naturalSize: true,
    href: null,
  },
  {
    title: "Cirion",
    category: "Brand Identity & Digital Experience",
    year: "2026",
    headline:
      "A clear, modern brand and web experience built to guide business owners straight to the right service.",
    desc: "End-to-end brand identity, messaging hierarchy, and responsive web design in Figma for a business brokerage—consolidating dense pages into an authoritative narrative with sharp service copy and frictionless paths to inquiry.",
    outcome: null,
    stack: "BRAND IDENTITY • COPYWRITING • UX/UI • FIGMA",
    media: cirionVideo,
    href: null,
  },
  {
    title: "Furniture Studio",
    category: "Brand Storytelling & Web",
    year: "2025",
    headline:
      "An editorial digital lookbook that lets Scandinavian craftsmanship lead.",
    desc: "Brand presentation and gallery-inspired digital portfolio for a bespoke furniture designer—combining restrained typography, generous negative space, and tactile photography with a seamless quote inquiry experience.",
    outcome: null,
    stack: "ART DIRECTION • VISUAL STORYTELLING • UX/UI • FIGMA",
    media: ekImage,
    naturalSize: true,
    href: null,
  },
  {
    title: "Neon Family",
    category: "Brand, Art Direction & PR",
    year: "2018–2023",
    headline:
      "Building a neon studio in Montreal—from initial concept and glass bending to gallery installations and press.",
    desc: "Founded and led a bespoke neon design studio—bringing custom creative concepts from early sketches to glass bending, alongside visual design, brand identity, client collaborations, and media relations across contemporary art, galleries, and commercial spaces.",
    stack: "VISUAL DESIGN • CREATIVE DIRECTION • BRAND IDENTITY • PR",

    media: [
      { src: neonYellow, className: "max-h-[540px] w-auto" },
      { src: neonLaPresse, className: "max-h-[460px] w-auto" },
      { src: creve, className: "max-h-[550px] w-auto" },
      { src: leo, className: "max-h-[520px] w-auto" },
      { src: sidlee, className: "max-h-[550px] w-auto" },
      { src: annaBio, className: "max-h-[520px] w-auto" },
      { src: sauge, className: "max-h-[550px] w-auto scale-[1.15]" },
      { src: neonGallery, className: "max-h-[550px] w-auto" },
      { src: long, className: "max-h-[550px] w-auto" },
    ],
    naturalSize: true,
    href: null,
  },
  {
      title: "Stack Influence",
      category: "Influencer Marketing & Content",
      year: "2018–2023",
      headline:
        "Scaling creator campaigns and brand ambassador storytelling on an international influencer platform.",
      desc: "Managed creator onboarding, ambassador relationships, and campaign workflows across consumer brands—creating and publishing dedicated campaign landing pages in WordPress that balanced brand guidelines with authentic creator storytelling.",
      stack: "INFLUENCER MARKETING • CAMPAIGN LANDING PAGES • WORDPRESS • CONTENT",
  
    media: [
      { src: stackMary, contain: true },
      { src: stack1, contain: true },
      { src: stackSavour, contain: false },
      { src: stack2, contain: true },
      { src: stack3, contain: true },
    ],
    contain: true,
    href: null,
  },
  {
      title: "we_change — Fryshuset",
      category: "Project Management & Creative Production",
      year: "2017–2018",
      headline:
      "Leading a national Agenda 2030 tour reaching over 10,000 participants across Sweden.",
      desc: [
        "Project manager for we_change at Fryshuset, Sweden’s largest youth sustainability initiative—overseeing budgets, full-scale tour logistics (venues, travel, and accommodation), moderator recruitment, and sponsor and partner activations.",
        "Also took part in the creative development of the live stage show alongside Dona Hariri and Niklas Mesaros, driving strong engagement and widespread organic social reach nationwide.",
      ],
      outcome: null,
    stack: "PROJECT MANAGEMENT • PARTNERSHIPS • CREATIVE PRODUCTION • LIVE EVENTS",

      media: [
        { src: wechange2, contain: false },
        { src: wechange1, contain: true },
        { src: wechange3, contain: true },
        { src: change, contain: true },
        { src: wechange4, contain: true },
      ],
      contain: true,
      href: null,
    },
  
    { 
      title: "ANPR Communications",
      category: "PR & Editorial Copy",
      year: "2016–2017",
      headline:
        "Supporting PR consultants in daily agency work across Swedish and international brands, including Bose and Fitbit.",
      desc: "Media monitoring, localized press releases, media relations, event planning, and coordination for global product launches and press events.",
      outcome: null,
      stack: "PRESS RELEASES • EVENT PLANNING • MEDIA RELATIONS • COPYWRITING • SOCIAL MEDIA",
      media: [
        { src: fitbitPress, className: "max-h-[540px] w-auto" },
        { src: fitbit, className: "max-h-[470px] w-auto" },
        { src: bosehead, className: "max-h-[470px] w-auto" },
        { src: bosephones, className: "max-h-[470px] w-auto" },
      ],
      naturalSize: true,
      href: null,
    }, 
];

export const ABOUT = {
  label: "About",
  statement: {
    lead: ["From bending neon", "to building brands."],
    highlights: ["neon", "brands"],
  },
  body: [
    "I’ve always been drawn to the intersection of storytelling, culture, and business — whether that meant running a neon studio in Montreal, working in PR, or shaping digital brand experiences. The core has always been the same: understanding people, telling a compelling story, and creating real business value.",
    "With a background spanning journalism, PR, entrepreneurship, and digital product design, I bridge creative direction with hands-on execution — combining classic craftsmanship, editorial storytelling, and modern digital tools to turn ideas into experiences that stick.",
  ],
  portraitAlt: "Portrait of Anna Döhmers",
  facts: [
    {
      label: "Brand & Creative",
      value: "Brand Identity · Art Direction · Graphic Design · Visual Storytelling",
    },
    {
      label: "Content & PR",
      value: "Copywriting · Editorial · Media Relations · Social Strategy",
    },
    {
      label: "Digital & Web",
      value: "Web Design & Development · UX/UI · Figma · WordPress · AI Workflows",
    },
    {
      label: "Campaigns & Leadership",
      value: "Project Management · Partnerships · Influencer Marketing · Analytics",
    },
    {
      label: "Languages",
      value: "Swedish · English · Finnish · Russian",
    },
  ],
};

export const FOOTER = {
  label: "Contact",
  headline: { lead: "Let’s ", accent: "talk." },
};