'use client';

import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { soundManager } from '@/hooks/useAudioManager';

gsap.registerPlugin(ScrollTrigger);

/**
 * Showcase strip — merged from PORTFOLIO-MINIMAL's ShowcaseParallax region:
 * two opposing scroll-scrubbed rows of B&W project imagery.
 */
const ShowcaseParallax = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.showcase-row-1', {
        x: '-24%',
        ease: 'none',
        scrollTrigger: {
          trigger: '.home-showcase',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      gsap.from('.showcase-head', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.home-showcase', start: 'top 78%', once: true },
      });

      gsap.to('.showcase-row-2', {
        x: '16%',
        ease: 'none',
        scrollTrigger: {
          trigger: '.home-showcase',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  /** Carousel chips use the PROJECT LIST numbering (projects.ts id order). */
  const PROJECT_NO: Record<string, string> = {
    '/Projects/skydive/cover.jpg': '01',
    '/Projects/another-me/cover.jpg': '02',
    '/Projects/peace-keeper/cover.jpg': '03',
    '/Projects/insight-to-action/cover.jpg': '04',
    '/Projects/sentinel/cover.jpg': '05',
  };

  const row1Images = [
    { src: '/Projects/skydive/cover.jpg', caption: 'SKYDIVE — multimodal desktop agent' },
    { src: '/Projects/peace-keeper/cover.jpg', caption: 'PromiseKeeper — CRM to delivery handoff' },
    { src: '/Projects/sentinel/cover.jpg', caption: 'SENTINEL — YOLOv8 surveillance' },
    { src: '/Projects/another-me/cover.jpg', caption: 'MATE — local-first AI companion' },
    { src: '/Projects/insight-to-action/cover.jpg', caption: 'Insight to Action — agentic supply chain' },
  ];

  const row2Images = [
    { src: '/Projects/another-me/cover.jpg', caption: 'MATE — persistent local memory' },
    { src: '/Projects/insight-to-action/cover.jpg', caption: 'LangGraph agent state machine' },
    { src: '/Projects/skydive/cover.jpg', caption: '20-tool MCP desktop control' },
    { src: '/Projects/peace-keeper/cover.jpg', caption: 'Gemini promise extraction' },
    { src: '/Projects/sentinel/cover.jpg', caption: 'MQTT alert pipeline' },
  ];

  const renderRow = (images: typeof row1Images, rowClass: string, extraClass: string) => (
    <div
      className={`${rowClass} flex whitespace-nowrap will-change-transform ${extraClass}`}
    >
      {images.concat(images).map((item, idx) => (
        <div
          key={idx}
          data-cursor-label="INSPECT"
          onMouseEnter={() => soundManager.playHover(0.12)}
          className="group relative shrink-0 w-[60vw] sm:w-[40vw] md:w-[24vw] aspect-[4/3] overflow-hidden rounded-2xl bg-elevated shadow-sm border border-ink/5 mr-[1.5vw] transition-all duration-500 ease-out hover:-translate-y-2 hover:rotate-[0.7deg] hover:border-accent/60 hover:shadow-[0_28px_55px_-14px_rgba(190,70,35,0.45)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.src}
            alt={item.caption}
            loading="lazy"
            className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4 pointer-events-none">
            <span className="font-mono text-xs text-white bg-black/70 px-2.5 py-1 rounded backdrop-blur translate-y-3 group-hover:translate-y-0 transition-transform duration-500 ease-out">
              {item.caption}
            </span>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-1/3 -translate-x-[220%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[430%]"
          />
          <span className="absolute left-3 top-3 font-mono text-[10px] tracking-widest text-white/85 bg-black/35 backdrop-blur px-2 py-0.5 rounded">
            /{PROJECT_NO[item.src] ?? '01'}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <section
      ref={containerRef}
      className="w-full flex flex-col home-showcase relative z-10 pt-16 md:pt-24 pb-20 md:pb-32 bg-cream text-ink overflow-hidden select-none"
    >
      <div className="flex flex-col px-6 sm:px-8 md:px-12 lg:px-16 mb-10 md:mb-14 max-w-7xl mx-auto w-full">
        <div className="showcase-head w-full relative flex flex-col gap-2 z-10">
          <div className="w-full flex flex-row justify-between text-ink/85 text-sm md:text-base font-mono tracking-tight">
            <span>Selected Work &amp; Telemetry</span>
            <span className="tracking-[-0.08em]">2026 ( 05 )</span>
          </div>
          <div className="block w-full h-px bg-ink/15" />
        </div>

        <div className="showcase-head flex flex-col gap-2 md:gap-4 text-ink tracking-tight mt-8 md:mt-12">
          <div className="flex items-center gap-2">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="size-2.5 text-ink/70" aria-hidden="true">
              <path d="M5 10L5 0" stroke="currentColor" />
              <line y1="5" x2="10" y2="5" stroke="currentColor" />
            </svg>
            <span className="text-xs md:text-sm font-mono text-ink/70 uppercase tracking-wider">
              (Visual Evidence)
            </span>
          </div>
          <p className="text-2xl md:text-4xl lg:text-[2.6rem] font-light font-sans tracking-tight leading-tight text-ink max-w-4xl">
            AI products with rigorous engineering underneath — and clean, fast interfaces on top.
          </p>
        </div>
      </div>

      <div className="relative flex flex-col showcase-wrapper items-center gap-[1.5vw] overflow-x-hidden w-full">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-14 md:w-28 z-20 bg-gradient-to-r from-cream to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-14 md:w-28 z-20 bg-gradient-to-l from-cream to-transparent" />
        {renderRow(row1Images, 'showcase-row-1', 'items-end -translate-x-12')}
        {renderRow(row2Images, 'showcase-row-2', 'items-start justify-end -translate-x-48 mt-2 md:mt-4')}
      </div>
    </section>
  );
};

export default ShowcaseParallax;
