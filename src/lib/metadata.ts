import { Metadata } from 'next';

export const siteMetadata: Metadata = {
  title: {
    default: 'Rao Qasim | AI Engineer',
    template: '%s | Rao Qasim',
  },
  description:
    'Rao Qasim is an AI engineer from Pakistan and a four-time hackathon winner (AIR NEXUS, AIR AI ANTHEM, GIKI MICATHON, FASTN). He builds LLM apps, AI agents and ML-powered web products — SKYDIVE, MATE, PromiseKeeper, SENTINEL.',
  keywords: [
    'Rao Qasim',
    'AI Engineer',
    'Next.js',
    'React',
    'JavaScript',
    'LLM Apps',
    'AI Agents',
    'Machine Learning',
    'Deep Learning',
    'Hackathon Winner',
    'MCP',
    'LangGraph',
    'Computer Vision',
    'Portfolio',
  ],
  authors: [
    {
      name: 'Rao Qasim',
    },
  ],
  creator: 'Rao Qasim',
  metadataBase: new URL('https://raoqasim.vercel.app'),
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: 'Rao Qasim | AI Engineer',
    description:
      'AI engineer from Pakistan and four-time hackathon winner (AIR NEXUS · AIR AI ANTHEM · GIKI MICATHON · FASTN) — LLM apps, AI agents and ML-powered products.',
    url: 'https://raoqasim.vercel.app',
    siteName: 'Rao Qasim Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Rao Qasim | AI Engineer',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rao Qasim | AI Engineer',
    description:
      'AI engineer from Pakistan and four-time hackathon winner (AIR NEXUS · AIR AI ANTHEM · GIKI MICATHON · FASTN) — LLM apps, AI agents and ML-powered products.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};
