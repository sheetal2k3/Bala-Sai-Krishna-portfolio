'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  RESUME_PROFILE,
  RESUME_EXPERIENCE,
  RESUME_EDUCATION,
  RESUME_LANGUAGES,
  RESUME_PROJECTS,
  RESUME_SKILLS,
  RESUME_SYSTEMS,
} from '@/data/resumeData';

declare global {
  interface Window {
    __entryGuard?: ReturnType<typeof setTimeout>;
  }
}

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [softBg, setSoftBg] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // =========================================================================
  // 1. ENTRANCE ANIMATION (Web Animations API)
  // =========================================================================
  useEffect(() => {
    const d = document.documentElement;
    if (d.getAttribute('data-anim') !== 'pending') return;
    if (!('animate' in Element.prototype)) {
      d.removeAttribute('data-anim');
      return;
    }
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        d.removeAttribute('data-anim');
        return;
      }
    } catch {
      // ignore
    }

    const HERO = 'cubic-bezier(.16,1,.3,1)';
    const TYPE = 'cubic-bezier(.3,.7,.55,1)';
    const UI = 'cubic-bezier(.3,.7,.55,1)';
    const tweens: Animation[] = [];

    function anim(
      el: Element | null,
      keyframes: Keyframe[],
      options: KeyframeAnimationOptions
    ) {
      if (!el) return;
      if (getComputedStyle(el).display === 'none') return;
      tweens.push(el.animate(keyframes, { fill: 'both', ...options }));
    }

    let fired = false;

    function run() {
      const bust = document.querySelector('.bust');
      const logo = document.querySelector('.logo');
      const navLinks = document.querySelectorAll('.nav a');
      const controlsTop = document.querySelectorAll('.burger, .moon-btn, .mode-link');
      const lines = document.querySelectorAll('.headline .ln');
      const blurb = document.querySelector('.blurb');
      const instruments = document.querySelector('.instruments');

      anim(
        bust,
        [
          { opacity: 0, scale: 1.028 },
          { opacity: 1, scale: 1 },
        ],
        { duration: 1250, delay: 50, easing: HERO }
      );

      anim(
        logo,
        [
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1 },
        ],
        { duration: 550, delay: 300, easing: UI }
      );

      navLinks.forEach((el, i) => {
        anim(
          el,
          [
            { opacity: 0, translate: '0 -8rem' },
            { opacity: 1, translate: '0 0' },
          ],
          { duration: 500, delay: 380 + i * 40, easing: UI }
        );
      });

      controlsTop.forEach((el, i) => {
        anim(
          el,
          [
            { opacity: 0, translate: '0 -8rem' },
            { opacity: 1, translate: '0 0' },
          ],
          { duration: 500, delay: 440 + i * 60, easing: UI }
        );
      });

      lines.forEach((el, i) => {
        anim(
          el,
          [{ translate: '0 105%' }, { translate: '0 0' }],
          { duration: 660, delay: 580 + i * 110, easing: TYPE }
        );
      });

      anim(
        blurb,
        [
          { opacity: 0, translate: '0 12rem' },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 620, delay: 920, easing: TYPE }
      );

      anim(
        instruments,
        [
          { opacity: 0, translate: '0 12rem' },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 620, delay: 1060, easing: UI }
      );

      Promise.all(tweens.map((t) => t.finished.catch(() => {}))).then(() => {
        if (window.__entryGuard) clearTimeout(window.__entryGuard);
        d.setAttribute('data-anim', 'done');
        tweens.forEach((t) => t.cancel());
        requestAnimationFrame(() => {
          d.removeAttribute('data-anim');
        });
      });
    }

    function go() {
      if (fired) return;
      fired = true;
      requestAnimationFrame(run);
    }

    const v = videoRef.current;
    const videoReady = new Promise<void>((resolve) => {
      if (!v || v.readyState >= 2) {
        resolve();
        return;
      }
      const done = () => resolve();
      v.addEventListener('loadeddata', done, { once: true });
      v.addEventListener('error', done, { once: true });
    });

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.all([fontsReady, videoReady]).then(go);
    const floorTimer = setTimeout(go, 400);

    return () => {
      clearTimeout(floorTimer);
      tweens.forEach((t) => t.cancel());
    };
  }, []);

  // =========================================================================
  // 2. SECTION-WISE SMOOTH SCROLLING (aligned to each section divider line)
  // =========================================================================
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const sectionIds = [
      '#top',
      '#experience',
      '#projects',
      '#systems',
      '#skills',
      '#education',
      '#contact',
    ];

    let isAnimating = false;
    let animRaf = 0;
    let wheelCooldown: ReturnType<typeof setTimeout> | null = null;

    const getSections = () =>
      sectionIds
        .map((id) => document.querySelector(id) as HTMLElement | null)
        .filter((el): el is HTMLElement => Boolean(el));

    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

    const scrollToY = (targetY: number, duration = 720) => {
      if (animRaf) cancelAnimationFrame(animRaf);
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const clampedTarget = Math.max(0, Math.min(maxScroll, targetY));
      const startY = window.scrollY;
      const diff = clampedTarget - startY;

      if (Math.abs(diff) < 2) {
        window.scrollTo(0, clampedTarget);
        isAnimating = false;
        return;
      }

      let reduced = false;
      try {
        reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      } catch {
        reduced = false;
      }

      if (reduced) {
        window.scrollTo(0, clampedTarget);
        isAnimating = false;
        return;
      }

      isAnimating = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        window.scrollTo(0, startY + diff * easeOutQuart(progress));
        if (progress < 1) {
          animRaf = requestAnimationFrame(step);
        } else {
          window.scrollTo(0, clampedTarget);
          isAnimating = false;
          animRaf = 0;
        }
      };

      animRaf = requestAnimationFrame(step);
    };

    const getCurrentSectionIndex = (sections: HTMLElement[]) => {
      const y = window.scrollY + 8;
      let idx = 0;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= y) {
          idx = i;
        }
      }
      return idx;
    };

    const onWheel = (e: WheelEvent) => {
      // Ignore horizontal or pinch-zoom gestures
      if (e.ctrlKey || Math.abs(e.deltaY) < 4 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        return;
      }

      const sections = getSections();
      if (!sections.length) return;

      if (isAnimating) {
        e.preventDefault();
        return;
      }

      const idx = getCurrentSectionIndex(sections);
      const curr = sections[idx];
      const currTop = curr.offsetTop;
      const currBottom = currTop + curr.offsetHeight;
      const viewTop = window.scrollY;
      const viewBottom = viewTop + window.innerHeight;

      if (e.deltaY > 0) {
        // If current section is taller than viewport, allow natural scroll to its bottom first
        if (viewBottom < currBottom - 6) return;
        if (idx < sections.length - 1) {
          e.preventDefault();
          if (wheelCooldown) clearTimeout(wheelCooldown);
          scrollToY(sections[idx + 1].offsetTop);
          wheelCooldown = setTimeout(() => {
            wheelCooldown = null;
          }, 120);
        }
      } else {
        // If scrolled inside a taller section, allow natural scroll up to its top first
        if (viewTop > currTop + 6) return;
        if (idx > 0) {
          e.preventDefault();
          if (wheelCooldown) clearTimeout(wheelCooldown);
          scrollToY(sections[idx - 1].offsetTop);
          wheelCooldown = setTimeout(() => {
            wheelCooldown = null;
          }, 120);
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowDown' && e.key !== 'PageDown' && e.key !== 'ArrowUp' && e.key !== 'PageUp') {
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const sections = getSections();
      if (!sections.length) return;
      const idx = getCurrentSectionIndex(sections);
      const curr = sections[idx];

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (window.scrollY + window.innerHeight < curr.offsetTop + curr.offsetHeight - 6) return;
        if (idx < sections.length - 1) {
          e.preventDefault();
          scrollToY(sections[idx + 1].offsetTop);
        }
      } else {
        if (window.scrollY > curr.offsetTop + 6) return;
        if (idx > 0) {
          e.preventDefault();
          scrollToY(sections[idx - 1].offsetTop);
        }
      }
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const dest = document.querySelector(hash) as HTMLElement | null;
      if (!dest) return;

      e.preventDefault();
      scrollToY(dest.offsetTop);
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', handleAnchorClick);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', handleAnchorClick);
      if (animRaf) cancelAnimationFrame(animRaf);
      if (wheelCooldown) clearTimeout(wheelCooldown);
    };
  }, []);

  // =========================================================================
  // 3. MOBILE MENU, BRIGHTNESS & DARK MODE STATE
  // =========================================================================
  useEffect(() => {
    const d = document.documentElement;
    if (menuOpen) {
      d.setAttribute('data-menu', 'open');
    } else {
      d.removeAttribute('data-menu');
    }
  }, [menuOpen]);

  useEffect(() => {
    const d = document.documentElement;
    if (softBg) {
      d.setAttribute('data-bright', 'soft');
    } else {
      d.removeAttribute('data-bright');
    }
  }, [softBg]);

  useEffect(() => {
    const d = document.documentElement;
    if (darkMode) {
      d.setAttribute('data-theme', 'dark');
    } else {
      d.removeAttribute('data-theme');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleDocClick = (e: MouseEvent) => {
      if (!menuOpen) return;
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    };

    document.addEventListener('click', handleDocClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  // =========================================================================
  // 4. THE FIGURE'S TURN — MOUSE-SCRUB VIDEO
  // =========================================================================
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    let reducedMotion = false;
    let fineHover = false;
    try {
      reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      reducedMotion = false;
    }
    try {
      fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    } catch {
      fineHover = false;
    }

    if (reducedMotion) {
      v.pause();
      return;
    }

    if (!fineHover) {
      const startAutoplay = () => {
        v.play().catch(() => {});
      };
      if (v.readyState >= 3) {
        startAutoplay();
      } else {
        v.addEventListener('canplay', startAutoplay, { once: true });
      }
      return () => {
        v.removeEventListener('canplay', startAutoplay);
      };
    }

    const SENSITIVITY = 0.8;
    const EPSILON = 0.04;
    let prevX: number | null = null;
    let targetTime = 0;
    let seeking = false;
    let requested = -1;

    function duration() {
      return v && Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 0;
    }

    function pump() {
      if (!v) return;
      if (seeking || Math.abs(targetTime - v.currentTime) < EPSILON) return;
      seeking = true;
      requested = targetTime;
      try {
        v.currentTime = targetTime;
      } catch {
        seeking = false;
      }
    }

    const onSeeked = () => {
      seeking = false;
      if (targetTime !== requested) pump();
    };

    const onMouseMove = (e: MouseEvent) => {
      const d = duration();
      if (prevX === null || !d) {
        prevX = e.clientX;
        return;
      }
      const delta = prevX - e.clientX;
      prevX = e.clientX;
      if (!delta) return;
      const t = targetTime + (delta / window.innerWidth) * SENSITIVITY * d;
      targetTime = Math.max(0, Math.min(d, t));
      pump();
    };

    const resetAnchor = () => {
      prevX = null;
    };

    v.pause();
    function anchor() {
      if (!v) return;
      targetTime = v.currentTime;
      if (!v.currentTime) {
        v.currentTime = 0.001;
      }
    }
    v.addEventListener('loadeddata', anchor, { once: true });
    if (v.readyState >= 2) anchor();

    v.addEventListener('seeked', onSeeked);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', resetAnchor);
    window.addEventListener('blur', resetAnchor);
    document.addEventListener('visibilitychange', resetAnchor);

    return () => {
      v.removeEventListener('loadeddata', anchor);
      v.removeEventListener('seeked', onSeeked);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', resetAnchor);
      window.removeEventListener('blur', resetAnchor);
      document.removeEventListener('visibilitychange', resetAnchor);
    };
  }, []);

  return (
    <>
      {/* ===================================================================
          HERO STAGE (First Viewport)
         =================================================================== */}
      <section id="top" className="stage">
        {/* 1. Figure */}
        <div
          className="bust"
          role="img"
          aria-label="Translucent iridescent figure with light tracing through it, turning to its left"
        >
          <video
            ref={videoRef}
            className="bust-v"
            muted
            playsInline
            loop
            preload="auto"
            disablePictureInPicture
            tabIndex={-1}
            aria-hidden="true"
            src="https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/24f3c998-86fb-4f1d-9906-07c7fa740f8a.mp4"
          />
        </div>

        {/* 2. Burger */}
        <button
          ref={burgerRef}
          type="button"
          className="burger pin pin-tl"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen((prev) => !prev);
          }}
        >
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="3" y="8.4" width="18" height="1.7" rx=".85" />
            <rect x="3" y="13.9" width="18" height="1.7" rx=".85" />
          </svg>
        </button>

        {/* 3. Navigation */}
        <nav ref={navRef} id="primary-nav" className="nav pin pin-tl" aria-label="Primary">
          <ul className="col-a">
            <li>
              <a href="#experience" className="lead" onClick={() => setMenuOpen(false)}>
                Experience
              </a>
            </li>
            <li>
              <a href="#projects" onClick={() => setMenuOpen(false)}>
                Projects
              </a>
            </li>
            <li>
              <a href="#skills" onClick={() => setMenuOpen(false)}>
                Skills
              </a>
            </li>
          </ul>
          <ul className="col-b">
            <li>
              <a href="#systems" className="lead" onClick={() => setMenuOpen(false)}>
                Systems
              </a>
            </li>
            <li>
              <a href="#education" onClick={() => setMenuOpen(false)}>
                Education
              </a>
            </li>
            <li>
              <a
                href={RESUME_PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>

        {/* 4. Logo (BSK Monogram) */}
        <svg
          className="logo pin pin-tc"
          viewBox="0 0 68 38"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Bala Sai Krishna"
        >
          <text
            x="34"
            y="27"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="Questrial, system-ui, sans-serif"
            fontSize="24"
            letterSpacing="2"
          >
            BSK
          </text>
        </svg>

        {/* 5. Moon (Dark Mode Toggle) */}
        <button
          type="button"
          className="moon-btn pin pin-tr"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={darkMode}
          onClick={() => setDarkMode((prev) => !prev)}
        >
          <svg
            className="moon"
            viewBox="0 0 21 22"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M9.71 20.24 C12.47 19.82 14.94 18.02 16.40 15.36 C17.01 14.25 17.16 13.82 17.37 12.50 C17.53 11.50 17.53 10.75 17.37 9.75 C17.17 8.49 16.93 7.71 16.57 7.16 C16.40 6.89 16.16 6.48 16.05 6.27 C15.94 6.05 15.58 5.54 15.25 5.12 C13.81 3.35 11.91 2.23 11.63 3.02 C11.56 3.22 11.64 3.42 12.19 4.54 C12.91 6.00 13.00 6.40 13.00 8.12 C13.00 9.45 12.89 10.00 12.39 11.35 C12.04 12.27 11.81 12.74 11.37 13.38 C10.35 14.90 8.83 16.25 7.23 17.05 C6.28 17.53 5.73 17.67 4.75 17.67 C3.52 17.67 3.17 17.82 3.17 18.36 C3.17 18.88 3.88 19.31 5.71 19.87 C7.44 20.41 8.11 20.48 9.71 20.24 Z"
              fill="#000"
              fillRule="evenodd"
            />
          </svg>
        </button>

        {/* 6. Contact + Circle Button */}
        <a href="#contact" className="mode-link pin pin-tr" aria-label="Jump to contact">
          <span>Contact</span>
          <svg className="mode" viewBox="0 0 38 38" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path
              fill="#000"
              fillRule="evenodd"
              d="M19 .25A18.75 18.75 0 1 1 19 37.75 18.75 18.75 0 1 1 19 .25Z M19 13A6 6 0 1 0 19 25 6 6 0 1 0 19 13Z"
            />
          </svg>
        </a>

        {/* 7. Headline */}
        <h1 className="headline pin pin-ml"><span className="l1"><span className="ln">Bala Sai Krishna</span></span><span className="l2"><span className="ln">Python <b>Backend</b></span></span></h1>

        {/* 8. Blurb */}
        <p className="blurb pin pin-mr">
          Python Backend Developer with 1+ year of experience building <b>scalable</b> FastAPI services, MySQL schemas, and AWS S3 pipelines.
        </p>

        {/* 9. Instruments */}
        <div className="instruments">
          <button
            type="button"
            className="brightness pin pin-bl"
            aria-label="Toggle surface tone"
            onClick={() => setSoftBg((prev) => !prev)}
          >
            <svg viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="13" cy="13" r="7.5" fill="none" stroke="#000" strokeWidth="2" />
              <g fill="#000">
                <circle cx="13.000" cy="1.200" r="1.3" />
                <circle cx="18.900" cy="2.781" r="1.3" />
                <circle cx="23.219" cy="7.100" r="1.3" />
                <circle cx="24.800" cy="13.000" r="1.3" />
                <circle cx="23.219" cy="18.900" r="1.3" />
                <circle cx="18.900" cy="23.219" r="1.3" />
                <circle cx="13.000" cy="24.800" r="1.3" />
                <circle cx="7.100" cy="23.219" r="1.3" />
                <circle cx="2.781" cy="18.900" r="1.3" />
                <circle cx="1.200" cy="13.000" r="1.3" />
                <circle cx="2.781" cy="7.100" r="1.3" />
                <circle cx="7.100" cy="2.781" r="1.3" />
              </g>
            </svg>
          </button>

          <div className="tags pin pin-br">
            <a href="#projects" className="tag">
              FastAPI
            </a>
            <a href="#experience" className="tag">
              SQLAlchemy
            </a>
            <a href="#systems" className="tag">
              AWS S3
            </a>
          </div>
        </div>
      </section>

      {/* ===================================================================
          SCROLLABLE PORTFOLIO CONTENT
         =================================================================== */}
      <main className="portfolio-main">
        {/* 1. Experience & Summary */}
        <section id="experience" className="p-section">
          <div className="p-container">
            <div className="p-kicker">01 / Background &amp; Experience</div>
            <h2 className="p-heading">Professional Experience</h2>

            <div className="p-card" style={{ marginBottom: '22px' }}>
              <div className="p-kicker" style={{ marginBottom: '8px' }}>
                Professional Summary
              </div>
              <p className="p-lead">{RESUME_PROFILE.summary}</p>
            </div>

            {RESUME_EXPERIENCE.map((exp) => (
              <article key={exp.company} className="p-card">
                <div className="p-card-head">
                  <h3 className="p-card-title">{exp.role}</h3>
                  <span className="p-card-meta">{exp.period}</span>
                </div>
                <div className="p-card-meta">{exp.company}</div>
                <ul className="p-list">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 2. Projects */}
        <section id="projects" className="p-section">
          <div className="p-container">
            <div className="p-kicker">02 / Selected Work</div>
            <h2 className="p-heading">Projects</h2>

            <div className="p-grid-2">
              {RESUME_PROJECTS.map((proj) => (
                <article key={proj.title} className="p-card">
                  <div className="p-card-head">
                    <h3 className="p-card-title">{proj.title}</h3>
                    <span className="p-card-meta">Role: {proj.role}</span>
                  </div>

                  <div className="p-pills">
                    {proj.metrics.map((m) => (
                      <span key={m} className="p-pill p-pill-strong">
                        {m}
                      </span>
                    ))}
                  </div>

                  <ul className="p-list">
                    {proj.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>

                  <div className="p-pills">
                    {proj.technologies.map((tech) => (
                      <span key={tech} className="p-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Systems & APIs */}
        <section id="systems" className="p-section">
          <div className="p-container">
            <div className="p-kicker">03 / Architecture &amp; Endpoints</div>
            <h2 className="p-heading">Backend Systems</h2>

            <div className="p-grid-2">
              {RESUME_SYSTEMS.map((sys) => (
                <article key={sys.endpoint} className="p-card">
                  <div className="p-card-head">
                    <h3 className="p-card-title">{sys.title}</h3>
                    <span className="p-card-meta">{sys.latency} avg</span>
                  </div>
                  <div className="p-endpoint">{sys.endpoint}</div>
                  <p style={{ fontSize: '15px', lineHeight: 1.55, opacity: 0.88 }}>
                    {sys.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Technical Skills */}
        <section id="skills" className="p-section">
          <div className="p-container">
            <div className="p-kicker">04 / Capabilities</div>
            <h2 className="p-heading">Technical Skills</h2>

            <div className="p-grid-3">
              {RESUME_SKILLS.map((cat) => (
                <div key={cat.group} className="p-card">
                  <h3 className="p-card-title" style={{ marginBottom: '4px' }}>
                    {cat.group}
                  </h3>
                  <div className="p-pills">
                    {cat.items.map((item) => (
                      <span key={item} className="p-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Education & Languages */}
        <section id="education" className="p-section">
          <div className="p-container">
            <div className="p-kicker">05 / Academics</div>
            <h2 className="p-heading">Education &amp; Languages</h2>

            <div className="p-grid-2">
              <div className="p-card">
                {RESUME_EDUCATION.map((edu, i) => (
                  <div
                    key={edu.degree}
                    style={{
                      marginBottom: i < RESUME_EDUCATION.length - 1 ? '16px' : '0',
                      paddingBottom: i < RESUME_EDUCATION.length - 1 ? '16px' : '0',
                      borderBottom:
                        i < RESUME_EDUCATION.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                    }}
                  >
                    <div className="p-card-head">
                      <h3 className="p-card-title" style={{ fontSize: '18px' }}>
                        {edu.degree}
                      </h3>
                      <span className="p-card-meta">
                        {[edu.period, edu.score].filter(Boolean).join(' • ')}
                      </span>
                    </div>
                    <div className="p-card-meta">{edu.institution}</div>
                  </div>
                ))}
              </div>

              <div
                className="p-card"
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <h3 className="p-card-title" style={{ marginBottom: '8px' }}>
                    Languages
                  </h3>
                  <p className="p-card-meta">Fluent in written and spoken communication</p>
                  <div className="p-pills">
                    {RESUME_LANGUAGES.map((lang) => (
                      <span key={lang} className="p-pill">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: '24px' }}>
                  <a
                    href={RESUME_PROFILE.resumePath}
                    download="Bala Sai Krishna Resume.pdf"
                    className="p-btn"
                  >
                    Download Resume (PDF) ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Contact & Footer */}
        <section id="contact" className="p-section p-section-compact">
          <div className="p-container">
            <div className="p-kicker">06 / Get In Touch</div>
            <h2 className="p-heading">Contact</h2>

            <div className="p-card">
              <div className="p-card-head">
                <h3 className="p-card-title">{RESUME_PROFILE.name}</h3>
                <span className="p-card-meta">
                  {RESUME_PROFILE.role} • {RESUME_PROFILE.location}
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'baseline',
                  gap: '24px',
                  marginTop: '18px',
                  fontSize: '16px',
                }}
              >
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(RESUME_PROFILE.email)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-link"
                >
                  {RESUME_PROFILE.email} ↗
                </a>
                <a href={`tel:${RESUME_PROFILE.phone}`} className="p-link">
                  {RESUME_PROFILE.phone}
                </a>
                <a
                  href={RESUME_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-link"
                >
                  LinkedIn ↗
                </a>
              </div>

              <div style={{ marginTop: '24px' }}>
                <a
                  href={RESUME_PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-btn"
                >
                  View Resume PDF ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="p-footer">
          <div className="p-container p-footer-inner">
            <span>
              © {new Date().getFullYear()} {RESUME_PROFILE.name}
            </span>
            <a href="#top" className="p-link">
              Back to top ↑
            </a>
          </div>
        </footer>
      </main>
    </>
  );
}
