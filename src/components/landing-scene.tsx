"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";

import {
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
  SiSpringboot,
} from "react-icons/si";
import type { IconType } from "react-icons";

import { TransitionLink } from "@/components/page-transition";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

// Hero depth labels. `z` is the label's depth in the 3D scene (px, portrait = 0): negative sits
// behind the portrait, positive between the portrait and the camera. `side` is the screen edge the
// label is anchored to. Where each one lands on screen is set in CSS (--sx / --sy per label), and
// the CSS divides by the perspective scale so a near label is not pushed off screen.
type HeroLabel = {
  id: string;
  label: string;
  value: string;
  icon?: IconType;
  z: number;
  side: "left" | "right";
};

const HERO_LENS = 1200; // must match `perspective` on .scene-stage

const heroLabels: HeroLabel[] = [
  { id: "node", label: "Backend", value: "Node.js / NestJS", icon: SiNodedotjs, z: -260, side: "left" },
  { id: "info", label: "Malang · GMT+7", value: "Open to work", z: -230, side: "right" },
  { id: "spring", label: "Backend", value: "Java Spring Boot", icon: SiSpringboot, z: 90, side: "left" },
  { id: "pg", label: "Database", value: "PostgreSQL / SQL", icon: SiPostgresql, z: 100, side: "right" },
  { id: "next", label: "Frontend", value: "Next.js / React", icon: SiNextdotjs, z: 240, side: "left" },
  { id: "ts", label: "Language", value: "TypeScript", icon: SiTypescript, z: 250, side: "right" },
];

// Personal photos dealt onto the About "print table".
const prints = [
  { id: "portrait", src: "/opt/print-portrait-720.webp", width: 720, height: 405, alt: "Alvalen Shafel, portrait", caption: "Portrait" },
  { id: "stage", src: "/opt/print-stage-720.webp", width: 720, height: 960, alt: "Alvalen speaking on stage", caption: "On stage" },
  { id: "desk", src: "/opt/print-desk-720.webp", width: 720, height: 960, alt: "Alvalen's desk setup", caption: "The desk" },
  { id: "street", src: "/opt/print-street-720.webp", width: 720, height: 405, alt: "Street photograph, Yogyakarta", caption: "Street, Jogja" },
  { id: "field", src: "/opt/print-field-720.webp", width: 720, height: 720, alt: "Alvalen outdoors", caption: "Off duty" },
];

// Official Career History Data mapping
const experienceData = [
  {
    time: "Aug 2026 – Present",
    role: "Fullstack Engineer",
    company: "Vouch Technology PTE LTD",
    companyShort: "Vouch Technology",
    desc: "Shipping full-stack production features within days, including bringing a new platform from development to go-live in roughly two weeks. Engineered production AI systems with tool calling and graceful error recovery, and built core product workflows spanning payments, background processing, and third-party integrations.",
    skills: ["Next.js", "Node.js", "Generative AI", "Stripe", "GCP Cloud Tasks"]
  },
  {
    time: "Jun 2025 – Present",
    role: "Founder & Chief Technology Officer (Part-time)",
    company: "Intervyou (Google for Startups & NVIDIA Inception)",
    companyShort: "Intervyou",
    desc: "Bootstrapped an AI-powered SaaS to 10,000+ registered users and profitability on GCP Cloud Run. Architected a multi-agent AI assessment engine for content, audio, and non-verbal evaluation, and designed a token-based monetization system for B2B pilots across SMK Telkom schools.",
    skills: ["Next.js", "Node.js", "Multi-Agent AI", "GCP Cloud Run", "PostgreSQL", "Sentry"]
  },
  {
    time: "Aug 2025 – Aug 2026",
    role: "Fullstack Programmer",
    company: "MGG Software PTE LTD (Singapore Government Platform)",
    companyShort: "MGG Software",
    desc: "Contributed to a large-scale Singapore government enterprise platform on Spring Boot and React.js. Resolved a critical silent data-loss bug across 8 workflow services, cut endpoint latency ~50% on high-traffic modules, and delivered a third-party government integration with zero post-launch incidents.",
    skills: ["Java Spring Boot", "React.js", "MSSQL", "Oracle", "Azure AD", "Hibernate"]
  },
  {
    time: "Feb 2025 – Aug 2025",
    role: "IT Implementation Specialist",
    company: "Joki Proyek (Contract)",
    companyShort: "Joki Proyek",
    desc: "Engineered internal microservices architecture. Refactored legacy monolithic modules and optimized messaging systems using Laravel, Next.js, MySQL, PostgreSQL, and Docker containerizations.",
    skills: ["Next.js", "Laravel", "MySQL", "PostgreSQL", "MongoDB", "Docker"]
  },
  {
    time: "Jul 2024 – Jan 2025",
    role: "AI Trainer",
    company: "Outlier AI (Remote Freelance)",
    companyShort: "Outlier AI",
    desc: "Trained Large Language Models (LLM) using RLHF (Reinforcement Learning from Human Feedback), focusing on enhancing human language alignment, response verification, and fine-tuning prompt behaviors.",
    skills: ["Generative AI", "RLHF", "LLM", "Prompt Engineering"]
  },
  {
    time: "Sep 2023 – Jul 2025",
    role: "Web Developer & AI Consultant",
    company: "Freelance (Malang)",
    companyShort: "Freelance",
    desc: "Architected a multi-modal AI mental health support system integrating Gemini API with a RAG pipeline and domain-specific fine-tuning. Implemented RBAC across multi-tenant apps and maintained 70–80% client retention across 15+ delivered projects spanning LMS, E-Commerce, and ERP systems.",
    skills: ["Gemini API", "RAG", "Laravel", "MySQL", "RBAC"]
  },
  {
    time: "Aug 2023 – Feb 2025",
    role: "IoT and Fullstack Developer",
    company: "PT Hafdzamedia Teknologi Aplikasi",
    companyShort: "Hafdzamedia",
    desc: "Diagnosed N+1 query bottlenecks, cutting response times from 3–8s to under 300ms. Engineered real-time LMS features with Firebase Realtime Database and Laravel Broadcasting, implemented Redis caching for payments, and established zero-downtime CI/CD pipelines via GitHub Actions.",
    skills: ["Laravel", "Firebase", "Redis", "MySQL", "GitHub Actions"]
  }
];

// The About statement, word by word. `em` words are set in the italic serif.
const statementWords: { text: string; em?: boolean }[] = [
  { text: "I" }, { text: "am" }, { text: "a" }, { text: "Forward-Deployed", em: true }, { text: "AI" }, { text: "Engineer" }, { text: "who" }, { text: "works" }, { text: "side" }, { text: "by" }, { text: "side" }, { text: "with" }, { text: "customers" }, { text: "to" }, { text: "turn" }, { text: "AI" }, { text: "into" }, { text: "products", em: true }, { text: "people", em: true }, { text: "rely", em: true }, { text: "on.", em: true },
];

export default function LandingScene() {
  const shellRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLElement>(null);
  const [activeExp, setActiveExp] = useState(0);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, Draggable);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          small: "(max-width: 720px)",
        },
        (ctx) => {
          const { motion } = ctx.conditions as { motion: boolean; small: boolean };
          // Reduced motion: leave the composed opening frame as a static hero.
          if (!motion) return;

          // Timeline positions and durations are fractions of the hero's scroll length (total = 1).
          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: sceneRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
              fastScrollEnd: true,
              invalidateOnRefresh: true,
            },
          });

          // Viewfinder hero: the camera physically pushes in on the portrait (the whole world
          // moves toward a fixed 1200px lens), racks focus onto the face, then dives into the
          // glasses; the lens opens as a circular portal onto the paper page.
          const stage = sceneRef.current!.querySelector<HTMLElement>(".scene-stage")!;
          const portrait = stage.querySelector<HTMLElement>(".portrait-layer")!;
          // Where the near lens of the glasses sits inside the portrait image (fractions of its box).
          const LENS = { x: 0.478, y: 0.383 };
          const lensDx = () => portrait.offsetLeft + LENS.x * portrait.offsetWidth - stage.clientWidth / 2;
          const lensDy = () => portrait.offsetTop + LENS.y * portrait.offsetHeight - stage.clientHeight / 2;

          const focal = stage.querySelector<HTMLElement>(".vf-focal");
          const timecode = stage.querySelector<HTMLElement>(".vf-timecode");
          const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
          timeline.eventCallback("onUpdate", () => {
            const p = timeline.progress();
            if (focal) focal.textContent = `${Math.round(35 + Math.min(p / 0.62, 1) * 50)}mm`;
            if (timecode) {
              const frames = p * 24 * 14;
              timecode.textContent = `00:00:${pad(frames / 24)}:${pad(frames % 24)}`;
            }
          });

          // Beat 1 — hold, autofocus hunting (0 → 0.08)
          timeline.to(".scroll-cue", { autoAlpha: 0, duration: 0.06 }, 0.02);

          // Beat 2 — push in + rack focus (0.08 → 0.62)
          timeline.to(
            ".scene-world",
            { z: 560, x: () => -lensDx(), y: () => -lensDy(), duration: 0.54, ease: "power1.inOut" },
            0.08
          );
          timeline.fromTo(".office-layer", { "--blur": "0px" }, { "--blur": "7px", duration: 0.4 }, 0.08);

          // Autofocus on load (time-based, not scrubbed): the face starts soft, the bracket hunts, then locks.
          const af = gsap.timeline({ delay: 0.35 });
          af.fromTo(".portrait-layer", { "--blur": "9px" }, { "--blur": "0px", duration: 1.1, ease: "power2.out" }, 0);
          af.fromTo(
            ".vf-focus-box",
            { scale: 1.7, opacity: 0.5 },
            { scale: 1, opacity: 1, duration: 1.1, ease: "back.out(2.2)" },
            0
          );
          af.set(".vf-focus", { "--lock": 1 });
          af.set(".vf-af", { textContent: "AF ● LOCK" });

          const drift: Record<string, { x: number; ry: number }> = {
            node: { x: -8, ry: 10 },
            info: { x: 8, ry: -10 },
            next: { x: -34, ry: 32 },
            spring: { x: -24, ry: 26 },
            ts: { x: 34, ry: -32 },
            pg: { x: 26, ry: -28 },
          };
          Object.entries(drift).forEach(([id, { x, ry }]) => {
            timeline.to(
              `.depth-label--${id} .depth-label-drift`,
              { xPercent: x, rotationY: ry, duration: 0.5 },
              0.08
            );
          });
          // Everything in front of the face clears the lens before the dive.
          timeline.to(".depth-label--fg .depth-label-drift", { autoAlpha: 0, duration: 0.14 }, 0.34);
          timeline.to([".hero-caption", ".hero-surname"], { autoAlpha: 0, duration: 0.12 }, 0.44);
          timeline.to([".hero-name", ".depth-label--bg", ".vf-focus"], { autoAlpha: 0, duration: 0.1 }, 0.54);
          timeline.to(".vf-hud", { autoAlpha: 0, duration: 0.08 }, 0.58);

          // Beat 3 — dive into the glasses (0.62 → 0.90): the lens becomes the page.
          timeline.to(
            ".scene-world",
            { z: 900, duration: 0.24, ease: "power2.in" },
            0.62
          );
          timeline.fromTo(
            ".lens-portal",
            { scale: 0, autoAlpha: 1 },
            { scale: 1, duration: 0.24, ease: "power3.in" },
            0.66
          );
          timeline.to([".scene-vignette", ".scene-grain"], { autoAlpha: 0, duration: 0.08 }, 0.8);
          timeline.to(".scene-nav", { color: "#0a0a0a", duration: 0.05 }, 0.84);
          // Pad the timeline to a total of 1 so the positions above stay fractions of the scroll.
          timeline.to({}, { duration: 0.1 }, 0.9);

          // About: the statement "develops" word by word as it crosses the screen.
          gsap.fromTo(
            ".statement-word",
            { opacity: 0.46 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: ".statement", start: "top 82%", end: "bottom 48%", scrub: true },
            }
          );
        }
      );

      // Motion-only extras below the hero.
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const shell = shellRef.current!;

        // About: the prints start as one pile in the middle of the table and are dealt out on scroll.
        const table = shell.querySelector<HTMLElement>(".print-table")!;
        gsap.utils.toArray<HTMLElement>(".print-slot").forEach((slot, i) => {
          gsap.from(slot, {
            x: () => table.clientWidth / 2 - slot.offsetLeft - slot.offsetWidth / 2,
            y: () => table.clientHeight / 2 - slot.offsetTop - slot.offsetHeight / 2,
            rotation: (i % 2 ? 1 : -1) * (3 + i * 2),
            scale: 0.86,
            ease: "none",
            scrollTrigger: {
              trigger: table,
              start: "top 88%",
              end: "top 22%",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        });

        // Marquee: two crossing tapes that loop on their own and speed up / reverse with the scroll.
        const loops = gsap.utils.toArray<HTMLElement>(".marquee-band").map((band) => {
          const dir = Number(band.dataset.dir);
          const tween = gsap.fromTo(
            band.querySelector(".marquee-track"),
            { xPercent: dir < 0 ? 0 : -50 },
            { xPercent: dir < 0 ? -50 : 0, duration: 40, ease: "none", repeat: -1 },
          );
          // Start far into the loop so it can also run backwards without hitting time 0.
          tween.totalTime(tween.duration() * 500);
          return gsap.quickTo(tween, "timeScale", { duration: 0.5, ease: "power2.out" });
        });
        let heading = 1;
        const settle = gsap.delayedCall(0.2, () => loops.forEach((to) => to(heading))).pause();
        ScrollTrigger.create({
          trigger: ".marquee",
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = gsap.utils.clamp(-7, 7, self.getVelocity() / 240);
            if (v) heading = v < 0 ? -1 : 1;
            loops.forEach((to) => to(heading * (1 + Math.abs(v))));
            settle.restart(true);
          },
        });

        // Projects: each card sticks (CSS) and sinks back as the next one slides over it.
        const cards = gsap.utils.toArray<HTMLElement>(".stack-card");
        cards.slice(0, -1).forEach((card, i) => {
          gsap.fromTo(
            card.querySelector(".stack-card-inner"),
            { scale: 1, filter: "brightness(1)" },
            {
            scale: 0.93,
            filter: "brightness(0.45)",
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top bottom",
              end: "top 15%",
              scrub: true,
            },
            }
          );
        });
      });

      // Pointer-only extras: prints can be dragged around the table, and a negative loupe follows
      // the cursor over the contact sheet.
      media.add("(hover: hover) and (pointer: fine)", () => {
        const shell = shellRef.current!;
        Draggable.create(".print", { bounds: ".print-table", zIndexBoost: true });

        const grid = shell.querySelector<HTMLElement>(".sheet-grid")!;
        const loupe = shell.querySelector<HTMLElement>(".sheet-loupe")!;
        const moveX = gsap.quickTo(loupe, "x", { duration: 0.25, ease: "power3.out" });
        const moveY = gsap.quickTo(loupe, "y", { duration: 0.25, ease: "power3.out" });
        const onMove = (e: MouseEvent) => {
          const box = grid.getBoundingClientRect();
          moveX(e.clientX - box.left);
          moveY(e.clientY - box.top);
        };
        const onEnter = () => gsap.to(loupe, { autoAlpha: 1, scale: 1, duration: 0.25 });
        const onLeave = () => gsap.to(loupe, { autoAlpha: 0, scale: 0.6, duration: 0.25 });
        grid.addEventListener("mousemove", onMove);
        grid.addEventListener("mouseenter", onEnter);
        grid.addEventListener("mouseleave", onLeave);
        return () => {
          grid.removeEventListener("mousemove", onMove);
          grid.removeEventListener("mouseenter", onEnter);
          grid.removeEventListener("mouseleave", onLeave);
        };
      });
    }, shellRef);

    return () => context.revert();
  }, []);

  const renderLabel = (item: HeroLabel) => {
    const Icon = item.icon;
    const tier = item.z < 0 ? "far" : item.z < 150 ? "mid" : "near";
    return (
      <div
        key={item.id}
        className={`depth-label depth-label--${item.z < 0 ? "bg" : "fg"} depth-label--${tier} depth-label--${item.side} depth-label--${item.id}`}
        style={{ "--z": `${item.z}px`, "--k": HERO_LENS / (HERO_LENS - item.z) } as React.CSSProperties}
      >
        <div className="depth-label-drift">
          <div className="depth-label-card">
            {Icon && <Icon size={14} className="depth-label-icon" />}
            <div>
              <p>{item.label}</p>
              <strong>{item.value}</strong>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <main id="top" ref={shellRef} className="portfolio-shell">
      <link rel="preload" as="image" href="/opt/hero-room-1672.webp" media="(min-width: 769px)" />
      <link rel="preload" as="image" href="/opt/hero-room-960.webp" media="(max-width: 768px)" />
      <section ref={sceneRef} className="scene-scroll" aria-label="Alvalen Shafel introduction">
        <div className="scene-stage">
          {/* One 3D world: every child sits at its own depth (--z) under the stage's camera */}
          <div className="scene-world">
            <div className="office-layer" aria-hidden="true" />
            {heroLabels.filter((l) => l.z < 0).map(renderLabel)}
            <h1 className="hero-name">
              <span className="hero-name-text">Alvalen</span>
              <span className="sr-only"> Shafelbilyunazra — {site.role}</span>
            </h1>
            <div className="scene-wash" aria-hidden="true" />
            <div className="portrait-layer" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/opt/hero-portrait-1672.webp"
                srcSet="/opt/hero-portrait-960.webp 960w, /opt/hero-portrait-1672.webp 1672w"
                sizes="(max-width: 768px) 480px, 1672px"
                width={1672}
                height={941}
                alt=""
                fetchPriority="high"
                decoding="sync"
                draggable={false}
              />
            </div>
            <div className="vf-focus" aria-hidden="true"><div className="vf-focus-box" /></div>
            <p className="hero-surname"><span className="hero-surname-text">Shafel</span></p>
            <div className="hero-caption">
              <span>Full-Stack Software &amp; AI Engineer</span>
              <span>Enterprise Systems & AI Products</span>
            </div>
            {heroLabels.filter((l) => l.z >= 0).map(renderLabel)}
          </div>

          <div className="scene-grain" aria-hidden="true" />
          <div className="scene-vignette" aria-hidden="true" />

          {/* Viewfinder HUD */}
          <div className="vf-hud" aria-hidden="true">
            <i className="vf-corner vf-corner--tl" /><i className="vf-corner vf-corner--tr" />
            <i className="vf-corner vf-corner--bl" /><i className="vf-corner vf-corner--br" />
            <div className="vf-rec"><span className="vf-rec-dot" />REC <span className="vf-timecode">00:00:00:00</span></div>
            <div className="vf-format">RAW · 4K · 24 FPS</div>
            <div className="vf-readout">
              <span className="vf-focal">35mm</span><span>ƒ/1.8</span><span>1/125</span><span>ISO 400</span>
              <span className="vf-af">AF ○ HUNT</span>
            </div>
          </div>

          {/* The glasses lens, opening onto the paper page */}
          <div className="lens-portal" aria-hidden="true" />

          <header className="scene-nav">
            <a className="wordmark" href="#top" aria-label="Alvalens home">ALVALENS<span>®</span></a>
            <div className="nav-status"><span /> Available for select work</div>
            <a className="nav-contact" href="mailto:alvalen.shafel04@gmail.com">Let&apos;s talk <ArrowUpRight size={15} /></a>
          </header>

          <div className="scroll-cue"><span>Scroll to enter</span><ArrowDown size={16} /></div>
        </div>
      </section>

      {/* 1. ABOUT — statement, a table of prints you can drag, three notes, interests */}
      <section id="about" className="portfolio-section about-section" aria-label="About Alvalen">
        <div className="section-container">
          <p className="eyebrow">About</p>
          <h2 className="section-title">Who Am I?</h2>
          <p className="statement">
            {statementWords.map((word, i) => (
              <span key={i} className={`statement-word${word.em ? " statement-word--em" : ""}`}>
                {word.text}{" "}
              </span>
            ))}
          </p>
          <div className="about-actions">
            <a className="pill-link pill-link--solid" href={site.cv} target="_blank" rel="noopener noreferrer">
              Download CV <ArrowDown size={15} />
            </a>
            <a className="pill-link" href={`mailto:${site.email}`}>
              Email me <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="print-table">
          <span className="print-table-note print-table-note--tl">Five prints</span>
          <span className="print-table-note print-table-note--tr">Malang, Indonesia</span>
          <span className="print-table-note print-table-note--bl">Drag to rearrange</span>
          {prints.map((print) => (
            <div key={print.id} className={`print-slot print-slot--${print.id}`}>
              <figure className="print">
                <img src={print.src} srcSet={`${print.src.replace("-720", "-400")} 400w, ${print.src} 720w`} sizes="(max-width: 768px) 45vw, 24vw" alt={print.alt} width={print.width} height={print.height} loading="lazy" decoding="async" draggable={false} />
                <figcaption>{print.caption}</figcaption>
              </figure>
            </div>
          ))}
        </div>

        <div className="section-container">
          <div className="about-notes">
            <div className="about-note">
              <span className="about-note-num">Reliable</span>
              <h3>I build things that hold up</h3>
              <p>
                I care about software people can depend on: clear data, careful changes and fast pages. That habit comes from enterprise work, most recently on a Singapore government platform at <strong>MGG Software</strong>.
              </p>
            </div>
            <div className="about-note">
              <span className="about-note-num">Curious</span>
              <h3>I put AI to practical use</h3>
              <p>
                I like turning new AI capabilities into features real customers use, and I work close to the people I&apos;m building for. Today that means shipping AI products for hotels at <strong>Vouch</strong>.
              </p>
            </div>
            <div className="about-note">
              <span className="about-note-num">Owner</span>
              <h3>I think like a founder</h3>
              <p>
                I take ideas all the way from a sketch to paying users, and I weigh product and business alongside the code. I learned that by founding <strong>Intervyou</strong> and growing it to 10,000+ users.
              </p>
            </div>
          </div>

          <div className="interests">
            <h3>Education</h3>
            <div className="interest-item">
              <span className="interest-num">I.</span>
              <span className="interest-title">Best Graduate, Universitas Negeri Malang</span>
              <p className="interest-desc">Computer Science, class of 2025, with a 4.0 GPA.</p>
            </div>
            <div className="interest-item">
              <span className="interest-num">II.</span>
              <span className="interest-title">Top 3 Most Outstanding Student</span>
              <p className="interest-desc">Faculty of Engineering (Mawapres), for academics and innovation.</p>
            </div>
            <div className="interest-item">
              <span className="interest-num">III.</span>
              <span className="interest-title">Certified in AI and cloud</span>
              <p className="interest-desc">IBM Full Stack Developer, plus Generative AI and Deep Learning from DeepLearning.AI and AWS.</p>
            </div>
          </div>

          <div className="interests">
            <h3>Competitions</h3>
            <div className="interest-item">
              <span className="interest-num">I.</span>
              <span className="interest-title">Gold medal &amp; special award</span>
              <p className="interest-desc">Indonesia Inventor Day 2024, an international invention fair.</p>
            </div>
            <div className="interest-item">
              <span className="interest-num">II.</span>
              <span className="interest-title">National finalist, twice</span>
              <p className="interest-desc">PIMNAS 36 and 37, Indonesia&apos;s top student research competition.</p>
            </div>
            <div className="interest-item">
              <span className="interest-num">III.</span>
              <span className="interest-title">Bronze, 3rd place</span>
              <p className="interest-desc">LIDM 2024, the national student digital innovation competition.</p>
            </div>
          </div>

          <div className="interests interests--plain">
            <h3>Off the clock</h3>
            <div className="interest-item">
              <span className="interest-num">I.</span>
              <span className="interest-title">Gaming</span>
              <p className="interest-desc">Sims, RPGs and anything tactical.</p>
            </div>
            <div className="interest-item">
              <span className="interest-num">II.</span>
              <span className="interest-title">Photography</span>
              <p className="interest-desc">Street and editorial, mostly in black and white.</p>
            </div>
            <div className="interest-item">
              <span className="interest-num">III.</span>
              <span className="interest-title">Videography</span>
              <p className="interest-desc">Short cinematic pieces, cut and graded myself.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Film-leader ticker between About and Projects */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-band marquee-band--ink" data-dir="-1">
          <div className="marquee-track">
            {[0, 1, 2, 3].map((n) => (
              <span key={n} className="marquee-group">
                {["Full-stack engineer", "AI engineer", "Founder", "Enterprise systems", "SaaS products", "AI agents"].map((label, index) => (
                  <Fragment key={label}>
                    <b className={index % 2 ? "is-outline" : undefined}>{label}</b>
                    <i />
                  </Fragment>
                ))}
              </span>
            ))}
          </div>
        </div>
        <div className="marquee-band marquee-band--paper" data-dir="1">
          <div className="marquee-track">
            {[0, 1, 2, 3].map((n) => (
              <span key={n} className="marquee-group">
                {["TypeScript", "Next.js", "React", "Node.js", "Java", "Spring Boot", "Laravel", "PostgreSQL", "Prisma", "Gemini API", "Google Cloud"].map((label) => (
                  <Fragment key={label}>
                    <em>{label}</em>
                    <i />
                  </Fragment>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. PROJECTS — full-height cards that stack over each other as you scroll */}
      <section id="projects" className="portfolio-section stack-section" aria-label="Selected Projects">
        <div className="section-container">
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title">Projects</h2>
        </div>

        <div className="stack">
          {projects.map((project, i) => (
            <article key={project.slug} className="stack-card" style={{ "--i": i } as React.CSSProperties}>
              <div className="stack-card-inner">
                <div className="stack-card-text">
                  <div className="stack-card-top">
                    <span>{project.kind}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="stack-card-title">{project.title}</h3>
                  <p className="stack-card-tagline">{project.tagline}</p>
                  <p className="stack-card-desc">{project.summary}</p>
                  <div className="stack-card-tags">
                    {project.stack.slice(0, 5).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <TransitionLink
                    className="stack-card-link"
                    href={`/projects/${project.slug}`}
                    kicker={project.kind}
                    title={project.title}
                    preload={project.cover.src}
                  >
                    Read the case study <ArrowUpRight size={16} />
                  </TransitionLink>
                </div>
                <TransitionLink
                  className="stack-card-media"
                  href={`/projects/${project.slug}`}
                  kicker={project.kind}
                  title={project.title}
                  preload={project.cover.src}
                  aria-label={`View ${project.title} case study`}
                  tabIndex={-1}
                >
                  <i className="vf-corner vf-corner--tl" /><i className="vf-corner vf-corner--tr" />
                  <i className="vf-corner vf-corner--bl" /><i className="vf-corner vf-corner--br" />
                  <Image src={project.cover.src} alt={project.cover.alt} width={project.cover.width} height={project.cover.height} sizes="(max-width: 900px) 100vw, 62vw" />
                  <span className="stack-card-view">View</span>
                </TransitionLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. EXPERIENCE — a contact sheet: pick a frame, read the enlargement. */}
      <section id="experience" className="portfolio-section experience-section" aria-label="Professional Experience">
        <div className="section-container">
          <p className="eyebrow">Career</p>
          <h2 className="section-title">Experience</h2>

          <div className="sheet">
            <div className="sheet-grid">
              {experienceData.map((exp, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`sheet-cell ${activeExp === idx ? "sheet-cell--active" : ""}`}
                  aria-pressed={activeExp === idx}
                  onMouseEnter={() => setActiveExp(idx)}
                  onFocus={() => setActiveExp(idx)}
                  onClick={() => setActiveExp(idx)}
                >
                  <span className="sheet-cell-num">{idx + 1}</span>
                  <span className="sheet-cell-company">{exp.companyShort}</span>
                  <span className="sheet-cell-time">{exp.time}</span>
                </button>
              ))}
              {/* Unexposed frames at the end of the roll */}
              <span className="sheet-cell sheet-cell--blank" aria-hidden="true" />
              <span className="sheet-cell sheet-cell--blank" aria-hidden="true" />
              <span className="sheet-loupe" aria-hidden="true" />
            </div>

            <article key={activeExp} className="sheet-detail" aria-live="polite">
              <div className="sheet-detail-head">
                <span>{activeExp + 1} of {experienceData.length}</span>
                <span>{experienceData[activeExp].time}</span>
              </div>
              <h3 className="sheet-detail-role">{experienceData[activeExp].role}</h3>
              <p className="sheet-detail-company">{experienceData[activeExp].company}</p>
              <p className="sheet-detail-desc">{experienceData[activeExp].desc}</p>
              <div className="exp-expanded-tags">
                {experienceData[activeExp].skills.map((skill) => (
                  <span key={skill} className="exp-expanded-tag-pill">{skill}</span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. FOOTER / CONTACT SECTION */}
      <footer id="contact" className="portfolio-footer">
        <div className="section-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h2>ALVALENS<span>®</span></h2>
              <p>Full-stack software and AI engineer. I build enterprise backends and AI products that people pay for.</p>
            </div>
            <div className="footer-contact">
              <p className="eyebrow">Get in touch</p>
              <a href="mailto:alvalen.shafel04@gmail.com" className="email-link">alvalen.shafel04@gmail.com</a>
              <div className="social-links">
                <a href={site.cv} target="_blank" rel="noopener noreferrer">Download CV</a>
                <a href="https://github.com/Alvalens" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://www.instagram.com/alvalens_/" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="https://www.facebook.com/alvalen.shafel" target="_blank" rel="noopener noreferrer">Facebook</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} {site.name}</p>
            <p>Built with Next.js, GSAP & Tailwind v4</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
