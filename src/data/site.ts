import type { IconLink, LinkItem } from "./types";
import { A } from "./work";

// Prefix for files in /public when the site is served from a subpath (GitHub Pages).
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const site = {
  name: "Abdullah Al Galib",
  url: "https://galibcreatives.vercel.app",
  title: "Abdullah Al Galib | Motion Designer, Graphic Designer & Creative Director",
  description:
    "Portfolio of Abdullah Al Galib: motion design, video editing, graphic and print design, social media and brand work for Nsave, MatchBD, Munchies and more.",
  ogTitle: "Abdullah Al Galib | Portfolio",
  ogDescription: "Motion Designer, Graphic Designer & Creative Director from Bangladesh.",
};

export const media = {
  // bg-image.png with brighter fold highlights, upscaled to 3840px with light sharpening and grain against banding.
  heroBackground: `${base}/hero-silk.jpg`,
  showreel: `${A}/video/nsave-invest-loop.mp4`,
  showreelPoster: `${A}/poster/hero-invest.jpg`,
  portrait: `${base}/galib.avif`,
  ogImage: `${A}/og.jpg`,
  favicon: `${A}/favicon.svg`,
};

export const socials = {
  email: "algalib65@gmail.com",
  whatsapp: "https://wa.me/8801706811036",
  linkedin: "https://www.linkedin.com/in/abdullahalgalib65/",
  youtube: "https://www.youtube.com/@AbdullahAlGalib65",
  behance: "https://www.behance.net/abdullah-algalib",
};

export const navLinks: LinkItem[] = [
  { label: "Motion", href: "#motion" },
  { label: "Video Editing", href: "#video" },
  { label: "Graphic Design", href: "#design" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const roles = [
  "Motion Designer",
  "Graphic Designer",
  "Creative Director",
  "Social Media Manager",
  "Marketing Strategist",
];

export const experience = [
  {
    company: "MatchBD",
    // matchbd.png's shape filled with the brand's velvet.
    logo: `${base}/logos/matchbd-velvet.png`,
    url: "https://www.matchbd.com",
    color: "#953569",
    meta: "Matrimonial app · Bangladesh",
    role: "Social Media Manager & Strategic Marketing Planner · Motion & Graphic Designer",
    points: [
      "Planned the marketing strategy and ran social media for the app launch and growth campaigns.",
      "Designed the brand look: logo, social posts and stories, Google Ads, covers, hiring and launch campaigns.",
      "Made the motion system: gift-card campaign, CTA ads, TV L-shape for Nagorik TV, event LED-wall loops, logo animation and outro.",
      "Edited talking-head ads with Bangla captions and brand motion cards.",
    ],
  },
  {
    company: "Nsave",
    logo: `${base}/logos/nsave.svg`,
    url: "https://www.nsave.com",
    color: "#D60705",
    meta: "Remote · 1 year 2 months",
    role: "Motion Designer & Video Editor · Graphic & Print Designer",
    points: [
      "Made app ads, UGC-style reels and product promos for a fintech app.",
      "Designed graphics and print for campaigns and the brand.",
      "Delivered fast-turnaround short-form video for social channels, working remotely with the team.",
    ],
  },
  {
    company: "Munchies",
    logo: `${base}/logos/munchies.png`,
    // No url: munchies.com.bd shows a "domain expired" page (checked 2026-12-18).
    color: "#ff2fff",
    meta: "Promo",
    role: "Promo Video & Motion Design",
    points: ["Made a bold, high-energy product promo with kinetic type and food visuals."],
  },
];

export const services = [
  {
    title: "Motion Design",
    text: "App promos, explainers, logo animation, kinetic typography, broadcast and LED-wall loops.",
  },
  {
    title: "Video Editing",
    text: "Ads, reels, talking-head edits with captions and motion cards, wedding and event films.",
  },
  {
    title: "Graphic & Print",
    text: "Social posts and stories, ads, branding, logos, leaflets, stickers, covers and thumbnails.",
  },
  {
    title: "Social & Strategy",
    text: "Content plans, campaign ideas, launch strategy and running social media for brands.",
  },
];

// App icons: Adobe's current Ae and Pr from Wikimedia Commons, the rest from devicon (MIT).
export const tools = [
  { name: "After Effects", icon: `${base}/icons/after-effects.svg` },
  { name: "Premiere Pro", icon: `${base}/icons/premiere-pro.svg` },
  { name: "Photoshop", icon: `${base}/icons/photoshop.svg` },
  { name: "Illustrator", icon: `${base}/icons/illustrator.svg` },
  { name: "Blender", icon: `${base}/icons/blender.svg` },
];

export const about = [
  "I'm a motion designer, graphic designer and creative director from Bangladesh. I've worked remotely for over a year with Nsave on motion, video, graphic and print work. At MatchBD I ran social media and planned the marketing strategy while designing the brand's visuals and motion.",
  "I like work where the idea and the craft both matter: a clear message, told with motion that feels good to watch.",
];

/** Portfolio profiles, shown in About and Contact. */
export const profileLinks: IconLink[] = [
  { label: "YouTube channel", href: socials.youtube, external: true, icon: "youtube" },
  { label: "Behance portfolio", href: socials.behance, external: true, icon: "behance" },
];

export const contactLinks: IconLink[] = [
  { label: `Email ${socials.email}`, href: `mailto:${socials.email}`, icon: "gmail" },
  { label: "WhatsApp +880 1706 811036", href: socials.whatsapp, external: true, icon: "whatsapp" },
  { label: "LinkedIn", href: socials.linkedin, external: true, icon: "linkedin" },
  ...profileLinks,
];
