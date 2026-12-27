'use client';

import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { TECH_ICONS } from '@/lib/techIcons';
import { soundManager } from '@/hooks/useAudioManager';

gsap.registerPlugin(ScrollTrigger);

/**
 * Tech Stack — ported 1:1 from the Yashas reference portfolio's TechStackNew
 * (pyramid of icon tiles over a looping planet video, big gradient heading),
 * recolored only into Rao Qasim's ink / cream / orange theme. Same structure,
 * same tile sizes, same hover behaviour — only the palette changed.
 */

interface Tool {
  name: string;
  slug: string;
  color: string;
}

const ROWS: Tool[][] = [
  [
    { name: 'Python', slug: 'python', color: '#5BAAE0' },
    { name: 'JavaScript', slug: 'javascript', color: '#E8C93A' },
    { name: 'TypeScript', slug: 'typescript', color: '#4F8FE8' },
    { name: 'React', slug: 'react', color: '#61DAFB' },
    { name: 'Next.js', slug: 'nextdotjs', color: '#EDEDED' },
    { name: 'Node.js', slug: 'nodedotjs', color: '#7FC45E' },
    { name: 'FastAPI', slug: 'fastapi', color: '#2FD6B5' },
    { name: 'PostgreSQL', slug: 'postgresql', color: '#7FB2E5' },
    { name: 'MongoDB', slug: 'mongodb', color: '#6DBE5A' },
    { name: 'Docker', slug: 'docker', color: '#4DB8E8' },
    { name: 'Git', slug: 'git', color: '#F0614D' },
    { name: 'GitHub', slug: 'github', color: '#EDEDED' },
  ],
  [
    { name: 'Tailwind CSS', slug: 'tailwindcss', color: '#38BDF8' },
    { name: 'GSAP', slug: 'greensock', color: '#88CE02' },
    { name: 'ONNX', slug: 'onnx', color: '#2E7CF6' },
    { name: 'NVIDIA', slug: 'nvidia', color: '#76B900' },
    { name: 'Express', slug: 'express', color: '#EDEDED' },
    { name: 'TensorFlow', slug: 'tensorflow', color: '#F08C2E' },
    { name: 'PyTorch', slug: 'pytorch', color: '#F0734F' },
    { name: 'Scikit-learn', slug: 'scikitlearn', color: '#F5A524' },
    { name: 'OpenCV', slug: 'opencv', color: '#62C370' },
    { name: 'NumPy', slug: 'numpy', color: '#6E9FE8' },
  ],
  [
    { name: 'Pandas', slug: 'pandas', color: '#9B7FE8' },
    { name: 'Keras', slug: 'keras', color: '#F26D6D' },
    { name: 'Hugging Face', slug: 'huggingface', color: '#FFC93C' },
    { name: 'OpenAI', slug: 'openai', color: '#EDEDED' },
    { name: 'Gemini', slug: 'googlegemini', color: '#A78BFA' },
    { name: 'LangChain', slug: 'langchain', color: '#3ECF8E' },
    { name: 'Ollama', slug: 'ollama', color: '#EDEDED' },
    { name: 'Redis', slug: 'redis', color: '#E85A4F' },
  ],
  [
    { name: 'Firebase', slug: 'firebase', color: '#FFB300' },
    { name: 'Supabase', slug: 'supabase', color: '#3ECF8E' },
    { name: 'Prisma', slug: 'prisma', color: '#D8DEE9' },
    { name: 'MySQL', slug: 'mysql', color: '#6FA8D8' },
    { name: 'SQLite', slug: 'sqlite', color: '#9FC7E8' },
    { name: 'Socket.io', slug: 'socketdotio', color: '#EDEDED' },
  ],
  [
    { name: 'Kubernetes', slug: 'kubernetes', color: '#6E9FE8' },
    { name: 'AWS', slug: 'amazonwebservices', color: '#F5A524' },
    { name: 'Nginx', slug: 'nginx', color: '#4CAF7D' },
    { name: 'Vercel', slug: 'vercel', color: '#FFFFFF' },
  ],
  [
    { name: 'GraphQL', slug: 'graphql', color: '#E86BA8' },
    { name: 'Linux', slug: 'linux', color: '#EDEDED' },
  ],
];

export default function TechStack() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll('.pyr-tile'),
        { y: 36, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: { each: 0.035, from: 'start' },
          scrollTrigger: { trigger: section, start: 'top 72%', once: true },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tech-stack"
      aria-label="Tech stack"
      className="relative overflow-hidden bg-[#0d0b09] py-24 md:py-32"
    >
      {/* Planet video background (Yashas reference) + ink overlay + edge fades */}
      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        style={{ filter: 'hue-rotate(122deg) saturate(1.08) brightness(1.03)' }}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/video/techstack-planet.webm" type="video/webm" />
      </video>
      <div aria-hidden="true" className="absolute inset-0 bg-[#0d0b09]/55" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgba(255,77,46,0.13),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[150px] bg-gradient-to-b from-[#0d0b09] to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[150px] bg-gradient-to-t from-[#0d0b09] to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <p className="mb-4 text-center font-mono text-[11px] uppercase tracking-[0.35em] text-accent sm:text-xs">
          My Arsenal
        </p>
        <h2
          className="bg-clip-text text-center font-display text-[clamp(2.6rem,8vw,6.5rem)] font-semibold uppercase leading-none tracking-[0.08em] text-transparent"
          style={{
            backgroundImage:
              'linear-gradient(100deg, #F3EEE5 0%, #FFD9CC 32%, #FF7A5C 62%, #FF4D2E 100%)',
          }}
        >
          Tech Stack
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-relaxed text-cream/70 sm:text-base">
          The languages, frameworks and AI tooling behind everything I ship —
          hover a tile to light it up.
        </p>

        <div className="pyramid">
          {ROWS.map((row, ri) => (
            <div key={ri} className="pyr-row" role="list" aria-label={`Tech stack row ${ri + 1}`}>
              {row.map((tool) => {
                const glyph = TECH_ICONS[tool.slug];
                return (
                  <div
                    key={tool.slug}
                    role="listitem"
                    title={tool.name}
                    className="pyr-tile group"
                    style={{ '--tc': tool.color } as React.CSSProperties}
                    onMouseEnter={() => soundManager.playHover(0.12)}
                  >
                    {glyph ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="pyr-icon"
                      >
                        <path d={glyph.path} />
                      </svg>
                    ) : (
                      <span aria-hidden="true" className="pyr-icon-fallback">
                        {tool.name.charAt(0)}
                      </span>
                    )}
                    <span className="pyr-label">{tool.name}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
