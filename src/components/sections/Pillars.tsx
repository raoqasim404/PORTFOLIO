'use client';

import React, { useState, useRef, useEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { soundManager } from '@/hooks/useAudioManager';

gsap.registerPlugin(ScrollTrigger);

interface Pillar {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

const PILLARS: Pillar[] = [
  {
    index: '01',
    title: 'LLM & Agentic AI Systems',
    subtitle: 'Chat, retrieval and agents that finish real tasks',
    description:
      'I design and build LLM products end to end — streamed chat with persistent memory (MATE recalls past conversations from a local SQLite FTS5 index), agents that call real tools through MCP servers (SKYDIVE ships a 20-tool desktop MCP server), and multi-step LangGraph workflows that plan before they act. Local-first where privacy matters, hosted where it doesn\'t.',
    tags: ['LLM Apps', 'AI Agents', 'Tool Calling', 'Streaming UI', 'Local-first AI'],
  },
  {
    index: '02',
    title: 'Machine Learning & Deep Learning',
    subtitle: 'From first principles to trained models',
    description:
      'I know the concepts underneath the APIs: linear algebra, probability, gradient descent, neural architectures, transformers and attention. In shipped work that means real-time YOLOv8 detection across four live camera feeds (SENTINEL), Whisper speech-to-text driving a desktop agent (SKYDIVE), and z-score anomaly detection against a 90-day baseline (Insight → Action) — models picked and tuned against latency and failure modes, not hype.',
    tags: ['Computer Vision', 'Speech Recognition', 'Anomaly Detection', 'Transformers', 'PyTorch', 'TensorFlow'],
  },
  {
    index: '03',
    title: 'MLOps & Applied Product Engineering',
    subtitle: 'Production pipelines to products people actually use',
    description:
      'Models earn their keep in production, not in notebooks. I build the systems around them — Dockerized inference stacks (SENTINEL), deployed services with caching, rate-limit handling and logging (PromiseKeeper is live today) — and I put intelligence inside real products: a CRM copilot that turns won deals into tracked client promises, a local-first AI companion with persistent memory, and a voice-controlled desktop agent. React and Next.js on the surface; serious systems underneath.',
    tags: ['FastAPI', 'Docker', 'CI/CD', 'Next.js', 'React', 'AI UX'],
  },
  {
    index: '04',
    title: 'Proven Under Pressure',
    subtitle: 'Four hackathon titles — AIR NEXUS · AIR AI ANTHEM · GIKI MICATHON · FASTN',
    description:
      'Hackathons strip away everything except the work: a real problem, a ticking clock, and judges who have seen it all before. I have won four — AIR NEXUS, AIR AI Anthem, GIKI MICATHON and FASTN — by doing what I do everywhere else: scoping hard, building fast, and shipping something that actually runs before the deadline. The same discipline behind every project on this page, proven in public, under pressure.',
    tags: ['AIR NEXUS', 'AIR AI ANTHEM', 'GIKI MICATHON', 'FASTN'],
  },
];

/**
 * Pillars of AI — merged from PORTFOLIO-MINIMAL's CapabilitiesAccordion
 * region, moulded to Rao Qasim's field (AI engineering) and site theme.
 */
const Pillars = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeItem, setActiveItem] = useState<number | null>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.capability-line',
        { width: '0%' },
        {
          width: '100%',
          duration: 1.4,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.capabilities-container',
            start: 'top 75%',
          },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (followerRef.current) {
      gsap.to(followerRef.current, {
        x: x + 88,
        y: y - 46,
        duration: 0.35,
        ease: 'power2.out',
      });
    }
  };

  return (
    <section
      id="about"
      className="relative z-10 bg-cream text-ink rounded-t-4xl px-6 sm:px-8 md:px-12 lg:px-16 pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-3 mb-4">
          <span className="flex items-center gap-2 font-mono text-xs sm:text-sm uppercase tracking-widest text-ink/80">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="size-2.5" aria-hidden="true">
              <path d="M5 10L5 0" stroke="currentColor" />
              <line y1="5" x2="10" y2="5" stroke="currentColor" />
            </svg>
            (AI Taxonomy &amp; Capabilities)
          </span>
          <h2 className="font-display font-semibold tracking-[-0.04em] leading-[0.95] text-[clamp(2.5rem,7vw,6rem)]">
            Pillars of <span className="serif-accent text-accent">AI</span> Engineering
          </h2>
          <p className="max-w-2xl text-base sm:text-lg md:text-xl text-ink/85 font-sans leading-relaxed mt-2">
            I&apos;m Rao Qasim — an AI engineer who knows the concepts end to end, from
            gradient descent to agent loops, and builds projects where AI lives inside
            real products, not demos.
          </p>
        </div>

        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="capabilities-container relative w-full select-none mt-8 md:mt-12"
        >
          {/* Floating magnetic preview badge */}
          <div
            ref={followerRef}
            className={`pointer-events-none absolute -top-8 -left-8 z-30 transform -translate-x-1/2 -translate-y-1/2 px-4 py-2 rounded-full bg-ink text-cream text-[10px] font-mono tracking-widest uppercase transition-opacity duration-300 shadow-xl border border-white/20 ${
              activeItem !== null ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}
          >
            <span>AI Pillar [{activeItem !== null ? PILLARS[activeItem]?.index : ''}]</span>
          </div>

          <div className="flex flex-col">
            {PILLARS.map((cap, idx) => {
              const isOpen = activeItem === idx;

              return (
                <div
                  key={cap.index}
                  data-cursor-label={isOpen ? 'COLLAPSE' : 'INSPECT'}
                  onMouseEnter={() => {
                    setActiveItem(idx);
                    soundManager.playHover(0.2);
                  }}
                  onMouseLeave={() => setActiveItem(null)}
                  onClick={() => {
                    setActiveItem(isOpen ? null : idx);
                    soundManager.playClick(0.3);
                  }}
                  className="group cursor-pointer py-8 md:py-10 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                  tabIndex={0}
                  role="button"
                  aria-expanded={isOpen}
                  aria-label={`${cap.title} — ${isOpen ? 'collapse' : 'inspect'}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveItem(isOpen ? null : idx);
                    }
                  }}
                >
                  <div className="capability-line h-[1px] bg-ink/15 group-hover:bg-ink/40 transition-colors mb-8" />

                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-6 md:gap-12">
                      <span className="font-mono text-xs text-ink/70 tracking-widest">[{cap.index}]</span>
                      <div>
                        <h3 className="font-serif text-2xl md:text-4xl text-ink group-hover:translate-x-3 group-hover:text-accent-deep transition-all duration-300">
                          {cap.title}
                        </h3>
                        <p className="font-sans text-xs md:text-sm text-ink/75 mt-1.5 font-light">{cap.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 pl-12 md:pl-0">
                      <span className="font-mono text-xs uppercase tracking-widest text-ink/70 min-h-[44px] min-w-[44px] flex items-center justify-end">
                        {isOpen ? 'Collapse —' : 'Inspect +'}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out pl-12 md:pl-20 ${
                      isOpen ? 'max-h-96 opacity-100 pt-6' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="font-serif text-base md:text-lg text-ink/85 max-w-3xl leading-relaxed mb-6">
                      {cap.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cap.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[11px] px-3 py-1 bg-ink/5 hover:bg-accent/15 rounded-full text-ink/80 border border-ink/10 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="capability-line h-[1px] bg-ink/15" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pillars;
