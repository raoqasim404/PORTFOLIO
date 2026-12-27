'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useTransitionState } from 'next-transition-router';
import { useLenis } from '@/components/providers/SmoothScrollProvider';
import { useHandleLinkClick } from '@/lib/navigation';
import { site, socials, navLinks } from '@/lib/site';
import Link from 'next/link';
import Lenis from 'lenis';
import { Copyright, Sparkles, VolumeX } from 'lucide-react';
import { soundManager } from '@/hooks/useAudioManager';
import Magnetic from '@/components/ui/Magnetic';

interface MagneticHamburgerButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

const MagneticHamburgerButton: React.FC<MagneticHamburgerButtonProps> = ({ isOpen, onClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rippleRef = useRef<HTMLSpanElement>(null);

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (typeof window !== 'undefined' && (window.matchMedia('(pointer: coarse)').matches || !window.matchMedia('(hover: hover)').matches)) return;
    const button = buttonRef.current;
    const ripple = rippleRef.current;
    if (!button || !ripple) return;

    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const maxDistance = Math.max(
      Math.hypot(x, y),
      Math.hypot(rect.width - x, y),
      Math.hypot(x, rect.height - y),
      Math.hypot(rect.width - x, rect.height - y),
    );
    const finalScale = (maxDistance * 2) / 100;

    gsap.set(ripple, { left: x, top: y, scale: 0, opacity: 1 });
    gsap.to(ripple, { scale: finalScale, opacity: 1, duration: 0.6, ease: 'power2.out', overwrite: 'auto' });
  };

  const handleButtonMouseLeave = () => {
    const button = buttonRef.current;
    const ripple = rippleRef.current;
    if (!button || !ripple) return;
    gsap.to(ripple, { scale: 0, opacity: 0, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
  };

  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return;

    const isTouch = window.matchMedia('(pointer: coarse)').matches || !window.matchMedia('(hover: hover)').matches;
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, { x: x * 0.35, y: y * 0.35, duration: 0.4, ease: 'power2.out' });
    };

    const handleMouseLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className="inline-flex justify-center items-center pointer-events-auto">
      <button
        ref={buttonRef}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleButtonMouseLeave}
        className="relative w-12 h-12 md:w-15 md:h-15 rounded-full overflow-hidden bg-elevated-dark border border-white/15 flex items-center justify-center cursor-pointer shadow-xl group"
        style={{ transformOrigin: 'center' }}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
        aria-controls="fullscreen-menu"
      >
        <span
          ref={rippleRef}
          className="absolute pointer-events-none rounded-full w-[100px] h-[100px] -translate-x-1/2 -translate-y-1/2 bg-accent opacity-0"
          style={{ transformOrigin: 'center' }}
        />

        <div className="relative z-10 w-5 h-3 flex items-center justify-center pointer-events-none">
          <span
            className={`absolute w-full h-[2px] rounded-full bg-cream transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              isOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0 rotate-0'
            }`}
            style={{ transformOrigin: 'center' }}
          />
          <span
            className={`absolute w-full h-[2px] rounded-full bg-cream transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              isOpen ? 'bottom-1/2 translate-y-1/2 -rotate-45' : 'bottom-0 rotate-0'
            }`}
            style={{ transformOrigin: 'center' }}
          />
        </div>
      </button>
    </div>
  );
};

/**
 * MINIMAL sound toggle (merged region): animated equalizer bars while SFX
 * are on, muted icon while off. State lives in the shared soundManager.
 */
const SoundToggleButton: React.FC = () => {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(soundManager.isEnabled());
  }, []);

  const toggleSound = () => {
    const next = !soundManager.isEnabled();
    soundManager.setEnabled(next);
    setEnabled(next);
    if (next) soundManager.playFocus(0.3);
  };

  return (
    <button
      type="button"
      onClick={toggleSound}
      data-no-click-sfx="true"
      aria-label={enabled ? 'Mute sound effects' : 'Enable sound effects'}
      aria-pressed={enabled}
      title={enabled ? 'Mute tactile SFX' : 'Enable tactile SFX'}
      className="h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-elevated-dark border border-white/15 text-cream flex items-center justify-center shadow-xl transition-colors hover:border-accent/60 hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
    >
      {enabled ? (
        <span className="flex items-end gap-[2.5px] h-4" aria-hidden="true">
          <span className="w-[2.5px] h-2.5 bg-current rounded-full animate-pulse" />
          <span className="w-[2.5px] h-4 bg-current rounded-full animate-pulse [animation-delay:120ms]" />
          <span className="w-[2.5px] h-3 bg-current rounded-full animate-pulse [animation-delay:240ms]" />
        </span>
      ) : (
        <VolumeX className="w-[18px] h-[18px]" aria-hidden="true" />
      )}
    </button>
  );
};

/** MINIMAL /universe button (merged region): opens the 3D cosmos overlay. */
const UniverseButton: React.FC = () => {
  const openUniverse = () => {
    soundManager.playFocus(0.3);
    window.dispatchEvent(new CustomEvent('raoqasim:open-universe'));
  };

  return (
    <button
      type="button"
      onClick={openUniverse}
      data-no-click-sfx="true"
      aria-label="Open 3D universe"
      title="Open 3D universe"
      data-cursor-label="EXPLORE"
      className="group relative h-11 sm:h-12 px-3.5 sm:px-4 rounded-full bg-elevated-dark border border-white/15 text-cream flex items-center justify-center gap-2 shadow-xl transition-all duration-300 hover:border-accent/70 hover:shadow-[0_0_24px_-4px_rgba(255,77,46,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
    >
      <Sparkles className="w-4 h-4 text-accent transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" aria-hidden="true" />
      <span className="hidden md:inline font-mono text-xs uppercase tracking-wider">/universe</span>
      <span aria-hidden="true" className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
      </span>
    </button>
  );
};

interface NavbarBrandProps {
  logoRef?: React.RefObject<any>;
  handleLinkClick: (href: string) => void;
}

const NavbarBrand: React.FC<NavbarBrandProps> = ({ logoRef, handleLinkClick }) => {
  return (
    <Magnetic strength={0.3}>
      <Link
        ref={logoRef as any}
        href="/#top"
        onClick={(e) => {
          e.preventDefault();
          handleLinkClick('/#top');
        }}
        className="group flex items-center cursor-pointer select-none py-1 text-warm"
        aria-label="Rao Qasim Home"
      >
        <div className="transition-transform duration-500 ease-in-expo group-hover:rotate-[360deg] flex items-center justify-center">
          <Copyright className="w-[18px] h-[18px]" />
        </div>
        <div className="relative ms-2 flex items-center whitespace-nowrap text-warm text-lg font-sans tracking-wide font-medium leading-none">
          <span>rao</span>
          <span className="relative inline-flex items-center overflow-hidden transition-all duration-500 ease-in-expo w-[54px] group-hover:w-[94px]">
            <span className="transition-transform duration-500 ease-in-expo group-hover:-translate-x-full inline-block">
              qasim
            </span>
            <span className="absolute left-0 ps-0.5 transition-transform duration-500 ease-in-expo translate-x-full group-hover:translate-x-0 inline-block">
              qasim404
            </span>
          </span>
        </div>
      </Link>
    </Magnetic>
  );
};

interface LinkItem {
  name: string;
  href: string;
  menuOnly?: boolean;
}

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  handleLinkClick: (href: string) => void;
  links: LinkItem[];
}

const FullscreenMenu: React.FC<FullscreenMenuProps> = ({ isOpen, onClose, handleLinkClick, links }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const curvePathRef = useRef<SVGPathElement>(null);
  const lineTopRef = useRef<HTMLDivElement>(null);
  const lineBotRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const linkRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const magnetRefs = useRef<(HTMLDivElement | null)[]>([]);
  const curveStateRef = useRef({ cx: 100 });
  const activeTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const prevOpenRef = useRef(false);

  useEffect(() => {
    const validLinks = linkRowRefs.current.filter(Boolean);
    gsap.set(backdropRef.current, { opacity: 0, force3D: true });
    gsap.set(menuRef.current, { xPercent: 100, x: 100, force3D: true });
    gsap.set(lineTopRef.current, { scaleX: 0, transformOrigin: 'left', force3D: true });
    gsap.set(lineBotRef.current, { scaleX: 0, transformOrigin: 'right', force3D: true });
    gsap.set(metaRef.current, { y: 20, opacity: 0, force3D: true });
    gsap.set(validLinks, { x: 80, opacity: 0, force3D: true });
    if (curvePathRef.current) {
      curvePathRef.current.setAttribute('d', 'M100 0 L200 0 L200 100 L100 100 Q100 50 100 0');
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && containerRef.current) {
        const focusables = Array.from(
          containerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
        );
        const hamburger = document.querySelector<HTMLElement>('[aria-controls="fullscreen-menu"]');
        if (hamburger) focusables.push(hamburger);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen === prevOpenRef.current) return;
    prevOpenRef.current = isOpen;

    if (activeTimelineRef.current) {
      activeTimelineRef.current.kill();
      activeTimelineRef.current = null;
    }

    const validLinks = linkRowRefs.current.filter(Boolean);
    const curvePath = curvePathRef.current;

    if (isOpen) {
      if (containerRef.current) {
        containerRef.current.style.visibility = 'visible';
        containerRef.current.style.pointerEvents = 'auto';
        containerRef.current.querySelector<HTMLElement>('nav a[href]')?.focus({ preventScroll: true });
      }

      curveStateRef.current.cx = -100;
      if (curvePath) {
        curvePath.setAttribute('d', 'M100 0 L200 0 L200 100 L100 100 Q-100 50 100 0');
      }

      gsap.set(backdropRef.current, { opacity: 0 });
      gsap.set(menuRef.current, { xPercent: 100, x: 100 });
      gsap.set(lineTopRef.current, { scaleX: 0 });
      gsap.set(lineBotRef.current, { scaleX: 0 });
      gsap.set(metaRef.current, { y: 20, opacity: 0 });
      gsap.set(validLinks, { x: 80, opacity: 0 });

      const tl = gsap.timeline({ defaults: { force3D: true } });
      activeTimelineRef.current = tl;

      tl.to(backdropRef.current, {
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out',
      }, 0)
        .to(menuRef.current, {
          xPercent: 0,
          x: 0,
          duration: 0.8,
          ease: 'menuEase',
        }, 0)
        .to(curveStateRef.current, {
          cx: 100,
          duration: 0.8,
          ease: 'menuEase',
          onUpdate: () => {
            if (curvePath) {
              curvePath.setAttribute(
                'd',
                `M100 0 L200 0 L200 100 L100 100 Q${curveStateRef.current.cx | 0} 50 100 0`
              );
            }
          },
        }, 0)
        .to(lineTopRef.current, {
          scaleX: 1,
          duration: 0.6,
          ease: 'menuEase',
        }, 0.1)
        .to(lineBotRef.current, {
          scaleX: 1,
          duration: 0.6,
          ease: 'menuEase',
        }, 0.15)
        .to(metaRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'menuEase',
        }, 0.25);

      validLinks.forEach((link, i) => {
        tl.to(link, {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'menuEase',
        }, 0.05 * i);
      });
    } else {
      const tl = gsap.timeline({
        defaults: { force3D: true },
        onComplete: () => {
          if (containerRef.current) {
            containerRef.current.style.visibility = 'hidden';
            containerRef.current.style.pointerEvents = 'none';
          }
          activeTimelineRef.current = null;
        },
      });
      activeTimelineRef.current = tl;

      validLinks.forEach((link, i) => {
        tl.to(link, {
          x: 80,
          opacity: 0,
          duration: 0.4,
          ease: 'power3.in',
        }, 0.02 * i);
      });

      tl.to(menuRef.current, {
        xPercent: 100,
        x: 100,
        duration: 0.8,
        ease: 'menuEase',
      }, 0.1)
        .to(curveStateRef.current, {
          cx: -100,
          duration: 0.8,
          ease: 'menuEase',
          onUpdate: () => {
            if (curvePath) {
              curvePath.setAttribute(
                'd',
                `M100 0 L200 0 L200 100 L100 100 Q${curveStateRef.current.cx | 0} 50 100 0`
              );
            }
          },
        }, 0.1)
        .to(lineTopRef.current, {
          scaleX: 0,
          duration: 0.4,
          ease: 'power3.in',
        }, 0)
        .to(lineBotRef.current, {
          scaleX: 0,
          duration: 0.4,
          ease: 'power3.in',
        }, 0)
        .to(metaRef.current, {
          y: 20,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
        }, 0)
        .to(backdropRef.current, {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.inOut',
        }, 0.2);
    }
  }, [isOpen]);

  const handleMagneticMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    if (typeof window !== 'undefined' && (window.matchMedia('(pointer: coarse)').matches || !window.matchMedia('(hover: hover)').matches)) return;
    const el = magnetRefs.current[index];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.35;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.35;
    gsap.to(el, { x: dx, y: dy, duration: 0.38, ease: 'power2.out' });
  };

  const handleMagneticMouseLeave = (index: number) => {
    if (typeof window !== 'undefined' && (window.matchMedia('(pointer: coarse)').matches || !window.matchMedia('(hover: hover)').matches)) return;
    const el = magnetRefs.current[index];
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1, 0.35)' });
  };

  return (
    <div
      ref={containerRef}
      id="fullscreen-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      style={{ visibility: 'hidden', pointerEvents: 'none' }}
      className="fixed inset-0 z-[9980]"
      aria-hidden={!isOpen}
    >
      <div
        ref={backdropRef}
        className="fixed inset-0 bg-black/65"
        style={{ willChange: 'opacity' }}
        onClick={onClose}
      />

      <div
        ref={menuRef}
        className="fixed top-0 right-0 h-dvh w-full md:w-[46%] lg:w-[45%] xl:w-[42%] z-[9981] bg-surface flex flex-col shadow-2xl"
        style={{ willChange: 'transform' }}
        onClick={(e) => e.stopPropagation()}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute top-0 -left-[99px] h-full w-[100px] pointer-events-none fill-surface stroke-none overflow-visible"
        >
          <path
            ref={curvePathRef}
            d="M100 0 L200 0 L200 100 L100 100 Q100 50 100 0"
            className="fill-surface"
          />
        </svg>

        <div className="relative w-full h-full flex flex-col overflow-hidden">
          <div
            ref={lineTopRef}
            className="absolute top-[72px] left-0 right-0 h-px bg-border-subtler"
          />
          <div
            ref={lineBotRef}
            className="absolute bottom-[170px] md:bottom-[100px] left-0 right-0 h-px bg-border-subtler"
          />

          <div className="flex justify-between items-center px-8 sm:px-10 md:px-14 h-20 border-b border-elevated-dark">
            <span className="text-gray-soft font-mono text-xs tracking-widest uppercase">Navigation</span>
          </div>

          <nav aria-label="Main menu" className="absolute top-[80px] bottom-[170px] md:bottom-[100px] left-0 right-0 flex flex-col justify-center px-8 sm:px-10 md:px-14 gap-2 md:gap-3">
            {links.map((link, i) => (
              <div
                key={link.href}
                ref={(el) => { linkRowRefs.current[i] = el; }}
                className="overflow-hidden py-1.5 md:py-2"
              >
                <div
                  ref={(el) => { magnetRefs.current[i] = el; }}
                  onMouseMove={(e) => handleMagneticMouseMove(e, i)}
                  onMouseLeave={() => handleMagneticMouseLeave(i)}
                  className="inline-block"
                >
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="group flex items-center gap-4 md:gap-6 text-left no-underline"
                  >
                    <span className="text-gray-soft font-mono text-xs md:text-sm transition-colors duration-300 group-hover:text-accent">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-[2.8rem] sm:text-[3.4rem] md:text-[3.8rem] lg:text-[4.4rem] xl:text-[4.8rem] font-black uppercase leading-none tracking-tight text-cream group-hover:text-accent transition-colors duration-300 flex overflow-hidden">
                      {link.name}
                    </span>
                    <span className="text-accent text-2xl md:text-3xl lg:text-4xl opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
                      →
                    </span>
                  </a>
                </div>
              </div>
            ))}
          </nav>

          <div
            ref={metaRef}
            className="absolute bottom-0 left-0 right-0 h-[170px] md:h-[100px] px-8 sm:px-10 md:px-14 pt-6 pb-6 md:pb-10 flex flex-col md:flex-row gap-4 md:gap-0 justify-between items-start md:items-end"
          >
            <div className="space-y-1 text-left">
              <p className="text-gray-soft font-mono text-xs uppercase tracking-widest mb-1.5">Get in Touch</p>
              <Magnetic strength={0.3}>
                <a
                  href={`mailto:${site.email}`}
                  className="group relative inline-block text-muted hover:text-white text-xs sm:text-sm transition-colors duration-300 py-0.5"
                >
                  <span>{site.email}</span>
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-accent origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out pointer-events-none block" />
                </a>
              </Magnetic>
            </div>

            <div className="flex gap-4 md:gap-6 justify-start flex-wrap">
              {[socials.github, socials.linkedin, socials.gmail, socials.instagram].map((s) => (
                <Magnetic key={s.label} strength={0.3}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-block text-gray-soft hover:text-cream text-xs font-mono uppercase tracking-widest transition-colors duration-300 py-1"
                  >
                    <span>{s.label}</span>
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-accent origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out pointer-events-none block" />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface NavbarProps {
  hamburgerOnly?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ hamburgerOnly = false }) => {
  const navRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLElement>(null);
  const linksContainerRef = useRef<HTMLUListElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [hasAnimated, setHasAnimated] = useState<boolean>(false);
  const lenisRef = useLenis() as React.RefObject<Lenis | null> | null;
  const { stage } = useTransitionState();
  const isTransitioning = stage === 'entering' || stage === 'leaving';

  useEffect(() => {
    if (hamburgerOnly) return;
    const isDone = typeof window !== 'undefined' && window.__preloaderDone === true;
    const logo = logoRef.current;
    const linksContainer = linksContainerRef.current;
    const mobileNav = mobileNavRef.current;

    if (isDone) {
      if (logo) gsap.set(logo, { y: 0, opacity: 1 });
      if (linksContainer) {
        const links = linksContainer.querySelectorAll('li');
        gsap.set(links, { y: 0, opacity: 1 });
      }
      if (mobileNav) gsap.set(mobileNav, { y: 0, opacity: 1 });
      setHasAnimated(true);
      return;
    }

    if (logo) gsap.set(logo, { y: -30, opacity: 0 });
    if (linksContainer) {
      const links = linksContainer.querySelectorAll('li');
      gsap.set(links, { y: -30, opacity: 0 });
    }
    if (mobileNav) gsap.set(mobileNav, { y: -30, opacity: 0 });

    const handlePreloaderComplete = () => {
      if (logo) {
        gsap.to(logo, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.1 });
      }
      if (linksContainer) {
        const links = linksContainer.querySelectorAll('li');
        gsap.to(links, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.07,
          ease: 'power3.out',
          delay: 0.15,
        });
      }
      if (mobileNav) {
        gsap.to(mobileNav, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.1 });
      }
      setHasAnimated(true);
    };

    window.addEventListener('preloaderComplete', handlePreloaderComplete);
    return () => window.removeEventListener('preloaderComplete', handlePreloaderComplete);
  }, [hamburgerOnly]);

  useEffect(() => {
    if (hamburgerOnly) {
      if (hamburgerRef.current) {
        gsap.set(hamburgerRef.current, { autoAlpha: 1, scale: 1 });
      }
      return;
    }

    const nav = navRef.current;
    const hamburger = hamburgerRef.current;
    const mobileNav = mobileNavRef.current;
    if (!nav || !hamburger) return;

    const scrollY = window.scrollY || window.pageYOffset;
    const scrollProgress = Math.min(scrollY / 80, 1);

    gsap.set(nav, { y: -120 * scrollProgress, opacity: 1 });
    if (mobileNav) gsap.set(mobileNav, { y: -190 * scrollProgress, opacity: 1 });

    // Control cluster (Universe / Sound / Menu) stays visible at all times,
    // merged from PORTFOLIO-MINIMAL's always-on header suite.
    gsap.set(hamburger, { autoAlpha: 1, scale: 1 });
  }, [hamburgerOnly]);

  useEffect(() => {
    if (hamburgerOnly) return;
    if (!hasAnimated || isTransitioning) return;

    const nav = navRef.current;
    const hamburger = hamburgerRef.current;
    const mobileNav = mobileNavRef.current;
    if (!nav || !hamburger) return;

    const scrollTrigger = ScrollTrigger.create({
      trigger: 'body',
      start: 'top top',
      end: '+=80',
      scrub: 0.5,
      onUpdate: (self) => {
        const progress = self.progress;
        gsap.to(nav, { y: -120 * progress, duration: 0 });
        if (mobileNav) gsap.to(mobileNav, { y: -190 * progress, duration: 0 });
      },
    });

    gsap.set(hamburger, { autoAlpha: 1, scale: 1 });

    return () => {
      scrollTrigger.kill();
    };
  }, [hasAnimated, hamburgerOnly, isTransitioning]);

  const wasMenuOpenRef = useRef(false);
  useEffect(() => {
    const activeLenis = lenisRef?.current ?? window.__lenis ?? null;
    if (activeLenis) {
      if (isMenuOpen) {
        activeLenis.stop();
      } else {
        activeLenis.start();
      }
    }
    if (wasMenuOpenRef.current && !isMenuOpen) {
      document.querySelector<HTMLButtonElement>('[aria-controls="fullscreen-menu"]')?.focus();
    }
    wasMenuOpenRef.current = isMenuOpen;
    requestAnimationFrame(() => {
      document.body.style.overflow = isMenuOpen ? 'hidden' : '';
      document.body.classList.toggle('menu-open', isMenuOpen);
    });
  }, [isMenuOpen, lenisRef]);

  useEffect(() => {
    if (isTransitioning && isMenuOpen) {
      setIsMenuOpen(false);
    }
  }, [isTransitioning, isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const handleLinkClick = useHandleLinkClick(setIsMenuOpen);

  const links: LinkItem[] = [...navLinks];

  const navStyle: React.CSSProperties = {
    opacity: isTransitioning ? 0 : 1,
    pointerEvents: isTransitioning ? 'none' : 'auto',
    transition: 'opacity 0.5s ease-in-out',
  };

  return (
    <>
      {!hamburgerOnly && (
        <nav
          ref={navRef}
          className="hidden lg:block fixed w-full py-6 z-50 bg-transparent"
          style={navStyle}
        >
          <div className="w-full px-6 sm:px-8 md:px-12 lg:px-16 flex justify-between items-center">
            <NavbarBrand logoRef={logoRef} handleLinkClick={handleLinkClick} />
          </div>
        </nav>
      )}

      {!hamburgerOnly && (
        <nav
          ref={mobileNavRef}
          className="mobile-navbar lg:hidden fixed w-full z-50 bg-transparent"
          style={navStyle}
        >
          <div className="flex justify-between items-center px-6 sm:px-8 h-20 w-full">
            <NavbarBrand handleLinkClick={handleLinkClick} />
            <div className="w-10 h-10" />
          </div>
        </nav>
      )}

      <div
        ref={hamburgerRef}
        className="fixed top-5 md:top-6 right-6 z-[9982] pointer-events-auto flex items-center gap-2.5 sm:gap-3"
        style={
          hamburgerOnly
            ? { opacity: 1, scale: 1 }
            : {
                opacity: isTransitioning ? 0 : 1,
                scale: isTransitioning ? 0 : 1,
                pointerEvents: isTransitioning ? 'none' : 'auto',
                transition: 'opacity 0.5s ease-in-out',
              }
        }
      >
        <UniverseButton />
        <SoundToggleButton />
        <MagneticHamburgerButton isOpen={isMenuOpen} onClick={toggleMenu} />
      </div>

      <FullscreenMenu
        isOpen={isMenuOpen && !isTransitioning}
        onClose={() => setIsMenuOpen(false)}
        handleLinkClick={handleLinkClick}
        links={links}
      />
    </>
  );
};

export default Navbar;
