'use client';

import { useEffect, useRef, useState } from 'react';
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';
import Magnetic from '@/components/ui/Magnetic';
import { socials } from '@/lib/site';

const railItems = [
  { key: 'github', Icon: FaGithub, label: 'GitHub' },
  { key: 'linkedin', Icon: FaLinkedinIn, label: 'LinkedIn' },
  { key: 'gmail', Icon: FaEnvelope, label: 'Gmail' },
  { key: 'instagram', Icon: FaInstagram, label: 'Instagram' },
] as const;

/**
 * Vertical social rail — hover behaviour ported from the Yashas reference
 * SocialIcons: the whole pill brightens and glows as the cursor approaches
 * (proximity), the hovered icon scales up with a white + orange halo, and
 * icons drift magnetically toward the cursor. Purple in the original →
 * ink/orange here. Fades out over the showcase strip / project list so it
 * never sits on top of the cards.
 */
export default function SocialRail() {
  const [hidden, setHidden] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const targets = ['.home-showcase', '#projects']
      .map((sel) => document.querySelector(sel))
      .filter((el): el is Element => el !== null);
    if (targets.length === 0) return;

    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        setHidden(visible.size > 0);
      },
      { threshold: 0.08 },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  // Proximity glow (Yashas SocialIcons): pill wakes up as the cursor nears.
  useEffect(() => {
    const pill = pillRef.current;
    if (!pill) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let raf = 0;
    let target = 0;
    let current = 0;
    const onMove = (e: MouseEvent) => {
      const rect = pill.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const dist = Math.hypot(dx, dy);
      const radius = 380;
      target = dist < radius ? Math.pow(1 - dist / radius, 1.2) : 0;
    };
    const loop = () => {
      current += (target - current) * 0.12;
      pill.style.setProperty('--proximity', current.toFixed(3));
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className={`fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 transition-all duration-500 min-[1330px]:block ${
        hidden ? 'pointer-events-none -translate-x-3 opacity-0' : 'translate-x-0 opacity-100'
      }`}
      aria-label="Social links"
      aria-hidden={hidden}
    >
      <div
        ref={pillRef}
        className="social-rail-pill flex flex-col items-center gap-1 rounded-full border border-white/15 bg-gradient-to-b from-elevated to-surface p-2 shadow-[0_18px_40px_-12px_rgba(17,16,14,0.55)]"
      >
        {railItems.map(({ key, Icon, label }) => (
          <Magnetic key={key} strength={0.35}>
            <a
              href={socials[key].href}
              {...(key === 'gmail' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              aria-label={`Rao Qasim on ${label}`}
              title={label}
              tabIndex={hidden ? -1 : 0}
              className="social-rail-link grid h-10 w-10 place-items-center rounded-full text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          </Magnetic>
        ))}
      </div>
    </div>
  );
}
