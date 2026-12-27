// Rao Qasim - https://raoqasim.vercel.app

export const site = {
  name: 'Rao Qasim',
  firstName: 'Rao',
  lastName: 'Qasim',
  handle: 'raoqasim404',
  brand: 'raoqasim',
  email: 'raoqasim404@gmail.com',
  location: 'Pakistan',
  timeZone: 'Asia/Karachi',
  timeZoneLabel: 'PKT',
  url: 'https://raoqasim.vercel.app',
  tagline: 'AI engineer building intelligent products with LLMs, agents, and modern web apps.',
  roles: [
    'AI Engineer',
    'LLM & Agentic AI Developer',
    'Machine Learning Engineer',
    'Open to Work Worldwide',
  ],
} as const;

export type SocialKey = 'github' | 'linkedin' | 'gmail' | 'instagram' | 'source';

export const socials: Record<SocialKey, { label: string; href: string }> = {
  github: { label: 'GitHub', href: 'https://github.com/raoqasim404' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-ahmed-qasim404/' },
  gmail: { label: 'Gmail', href: 'mailto:raoqasim404@gmail.com' },
  instagram: { label: 'Instagram', href: 'https://instagram.com/rao_qasim_rajpoot' },
  source: { label: 'Source Code', href: 'https://github.com/raoqasim404/PORTFOLIO' },
};

export const socialList: Array<{ label: string; href: string }> = [
  socials.github,
  socials.linkedin,
  socials.gmail,
  socials.instagram,
];

export const navLinks = [
  { name: 'Home', href: '/#top', menuOnly: true },
  { name: 'About', href: '/#about' },
  { name: 'Stack', href: '/#tech-stack' },
  { name: 'Work', href: '/#projects' },
  { name: 'Contact', href: '/#contact' },
] as const;
