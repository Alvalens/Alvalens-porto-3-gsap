"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiPostgresql,
  SiSpringboot,
} from "react-icons/si";
import type { IconType } from "react-icons";

// Hero depth labels. `z` is the label's depth in the 3D scene (px, portrait = 0):
// negative sits behind the portrait, positive between the portrait and the camera.
// Positions live in CSS (.depth-label--<id>) so they can change per breakpoint.
type HeroLabel = { id: string; label: string; value: string; icon?: IconType; z: number };

const heroLabels: HeroLabel[] = [
  { id: "node", label: "Backend", value: "Node.js / NestJS", icon: SiNodedotjs, z: -300 },
  { id: "info", label: "Malang · GMT+7", value: "Open to work", z: -220 },
  { id: "next", label: "Frontend", value: "Next.js / React", icon: SiNextdotjs, z: 140 },
  { id: "spring", label: "Backend", value: "Java Spring Boot", icon: SiSpringboot, z: 220 },
  { id: "ts", label: "Language", value: "TypeScript", icon: SiTypescript, z: 320 },
  { id: "pg", label: "Database", value: "PostgreSQL / SQL", icon: SiPostgresql, z: 400 },
];

// Official Full Stack SWE Project Data mapping
const projectsData = [
  {
    id: "intervyou",
    num: "01",
    title: "Intervyou AI",
    year: "2025",
    url: "https://www.intervyou.me",
    desc: "Google for Startups & NVIDIA backed SaaS platform providing realistic voice interview simulations. Leverages Gemini logic, responsive gesture tracking, and Midtrans payment processing for 3,000+ active users.",
    tags: ["NextJS", "TypeScript", "Prisma", "MySQL", "Midtrans", "GCP"],
    img: "/image/projects/web/intervyou/intervyou-thumbnail.jpg",
    featured: true
  },
  {
    id: "iv-kogen",
    num: "02",
    title: "iv-kogen",
    year: "2026",
    url: "#",
    desc: "Brand-aware AI content studio transforming brand guidelines into Instagram Carousels, Video Scripts, and Captions. Grounded in institutional style guides using sentence-aware chunking, batch embeddings, and Gemini RAG modules.",
    tags: ["NextJS", "TypeScript", "Gemini API", "RAG", "PostgreSQL", "Prisma"],
    img: "/image/projects/ai/iv-kogen/iv-kogen-thumbnail.png",
    featured: false
  },
  {
    id: "quanta",
    num: "03",
    title: "Quanta",
    year: "2026",
    url: "https://medium.com/@alvalens/automating-rationality-why-i-built-an-ai-sentinel-for-my-idx-portfolio-5020cc8e4ea4",
    desc: "Self-hosted AI agent monitoring a personal IDX stock portfolio. Scans news, technical indicators (OBV, PER, SMA-200), and schedules to push color-coded recommendations to Discord using Gemini AI Tool Calling.",
    tags: ["React", "NodeJS", "Express", "Prisma", "Gemini API", "AI Tool Calling"],
    img: "/image/projects/web/quanta/quanta-thumbnail.png",
    featured: false
  },
  {
    id: "modesakti",
    num: "04",
    title: "ModeSakti",
    year: "2026",
    url: "http://modesakti.com",
    desc: "National educational repository for Indonesian teachers to submit and discover inclusive innovations. Engineered with role-based validation workflow, server-side tables, Spatie permissions, and custom credentialing.",
    tags: ["PHP", "Laravel", "Inertia.js", "React", "Shadcn UI", "MySQL"],
    img: "/image/projects/web/modesakti/modesakti-thumbnail.png",
    featured: false
  }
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
    desc: "Bootstrapped an AI-powered SaaS to 3,000+ registered users and profitability on GCP Cloud Run. Architected a multi-agent AI assessment engine for content, audio, and non-verbal evaluation, and designed a token-based monetization system for B2B pilots across SMK Telkom schools.",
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

export default function LandingScene() {
  const sceneRef = useRef<HTMLElement>(null);
  const [activeProject, setActiveProject] = useState("intervyou");
  const [activeExp, setActiveExp] = useState(0);
  // Set when a touch/pen press lands on a closed project row: that tap opens the row instead of following its link.
  const openOnlyTap = useRef(false);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          small: "(max-width: 720px)",
        },
        (ctx) => {
          const { motion, small } = ctx.conditions as { motion: boolean; small: boolean };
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

          // Beat 1 — hold (0 → 0.10)
          timeline.to(".scroll-cue", { autoAlpha: 0, duration: 0.08 }, 0.02);

          // Beat 2 — dolly zoom (0.10 → 0.66).
          // The portrait is at z = 0, so it renders at scale 1 for any focal length. Shortening the
          // stage's perspective makes everything behind it shrink away and everything in front grow.
          timeline.fromTo(
            ".scene-stage",
            { "--cam": small ? "1800px" : "2400px" },
            { "--cam": small ? "800px" : "700px", duration: 0.56, ease: "power1.inOut" },
            0.1
          );
          timeline.to(".hero-name-text", { xPercent: -6, duration: 0.56 }, 0.1);
          timeline.to(".hero-surname-text", { xPercent: 8, duration: 0.56 }, 0.1);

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
              { xPercent: x, rotationY: ry, duration: 0.56 },
              0.1
            );
          });
          // Foreground labels are gone before they reach the lens.
          timeline.to(".depth-label--fg .depth-label-drift", { autoAlpha: 0, duration: 0.16 }, 0.46);

          // Beat 3 — invert to paper (0.66 → 0.90): the scene overexposes to the next section's colour.
          // It finishes before the hero's end so a fast scroll never carries noir layers onto the paper.
          timeline.to(".scene-wash", { autoAlpha: 1, duration: 0.14 }, 0.66);
          timeline.to(
            [".scene-vignette", ".scene-grain", ".hero-caption", ".hero-surname"],
            { autoAlpha: 0, duration: 0.14 },
            0.66
          );
          timeline.to(".scene-nav", { color: "#0a0a0a", duration: 0.14 }, 0.66);
          timeline.to(".portrait-layer", { autoAlpha: 0, duration: 0.1 }, 0.8);
          // Pad the timeline to a total of 1 so the positions above stay fractions of the scroll.
          timeline.to({}, { duration: 0.1 }, 0.9);
        }
      );
    }, sceneRef);

    return () => context.revert();
  }, []);

  const renderLabel = (item: HeroLabel) => {
    const Icon = item.icon;
    return (
      <div
        key={item.id}
        className={`depth-label depth-label--${item.z < 0 ? "bg" : "fg"} depth-label--${item.id}`}
        style={{ "--z": `${item.z}px` } as React.CSSProperties}
      >
        <div className="depth-label-drift">
          <div className="depth-label-card">
            {Icon && <Icon size={14} className="depth-label-icon" />}
            <div>
              <p>{item.label}</p>
              <h2>{item.value}</h2>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <main className="portfolio-shell">
      <section ref={sceneRef} className="scene-scroll" aria-label="Alvalen Shafel introduction">
        <div className="scene-stage">
          {/* One 3D world: every child sits at its own depth (--z) under the stage's camera */}
          <div className="scene-world">
            <div className="office-layer" aria-hidden="true" />
            {heroLabels.filter((l) => l.z < 0).map(renderLabel)}
            <h1 className="hero-name"><span className="hero-name-text">Alvalen</span></h1>
            <div className="scene-wash" aria-hidden="true" />
            <div className="portrait-layer" aria-hidden="true" />
            <p className="hero-surname"><span className="hero-surname-text">Shafel</span></p>
            <div className="hero-caption">
              <span>{"// Full Stack Software Engineer"}</span>
              <span>Enterprise Systems & AI Products</span>
            </div>
            {heroLabels.filter((l) => l.z >= 0).map(renderLabel)}
          </div>

          <div className="scene-grain" aria-hidden="true" />
          <div className="scene-vignette" aria-hidden="true" />

          <header className="scene-nav">
            <a className="wordmark" href="#intro" aria-label="Alvalens home">ALVALENS<span>®</span></a>
            <div className="nav-status"><span /> Available for select work</div>
            <a className="nav-contact" href="mailto:alvalen.shafel04@gmail.com">Let&apos;s talk <ArrowUpRight size={15} /></a>
          </header>

          <div className="scroll-cue"><span>Scroll to enter</span><ArrowDown size={16} /></div>
        </div>
      </section>

      {/* 1. ABOUT SECTION (Epic Editorial Spread) */}
      <section id="about" className="portfolio-section about-section" aria-label="About Alvalen">
        <div className="section-container">
          <div className="about-editorial-grid">
            <div className="about-visual">
              <div className="editorial-portrait-frame">
                <img src="/image/me-about-custom.png" alt="Alvalen Shafel" className="portrait-img" />
              </div>
              <div className="portrait-caption">
                <span>PORTRAIT // SF24</span>
                <span>MALANG, ID — 7°58&apos;S</span>
              </div>

              {/* Interests Matrix Redesigned as clean, epic editorial text index */}
              <div className="editorial-interests">
                <h3>INTERESTS</h3>
                <div className="interests-list">
                  <div className="interest-item">
                    <span className="interest-num">I.</span>
                    <div className="interest-content">
                      <span className="interest-title">Gaming</span>
                      <p className="interest-desc">Immersive simulation, RPG, and tactical systems.</p>
                    </div>
                  </div>

                  <div className="interest-item">
                    <span className="interest-num">II.</span>
                    <div className="interest-content">
                      <span className="interest-title">Photography</span>
                      <p className="interest-desc">Street, editorial B&W framing, and focal captures.</p>
                    </div>
                  </div>

                  <div className="interest-item">
                    <span className="interest-num">III.</span>
                    <div className="interest-content">
                      <span className="interest-title">Videography</span>
                      <p className="interest-desc">Cinematic narratives, color grading, and sequences.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="about-content">
              <p className="eyebrow">IDENTITY</p>
              <h2 className="section-title">Who Am I?</h2>
              
              <div className="editorial-panels">
                <div className="editorial-panel">
                  <span className="editorial-panel-eyebrow">01 / SYSTEMS</span>
                  <h3>Enterprise & Web Ecosystems</h3>
                  <p>
                    I am a <strong>Product-Minded Software Engineer</strong> specialized in bridging the gap between <strong>Modern Web Ecosystems and Enterprise Architectures</strong>. My journey is defined by high-stakes projects, ranging from government-scale microservices to scalable deployment pipelines.
                  </p>
                </div>

                <div className="editorial-panel">
                  <span className="editorial-panel-eyebrow">02 / LEADERSHIP</span>
                  <h3>Enterprise & AI SaaS Builder</h3>
                  <p>
                    Recognized as <strong>Best Computer Science Graduate</strong>, I bring a systems-engineering mindset to everything I build — from architecting enterprise-grade backends to founding and monetizing an AI SaaS product. My work spans full-stack product engineering and hands-on AI engineering across multi-agent pipelines and RAG architectures.
                  </p>
                </div>

                <div className="editorial-panel">
                  <span className="editorial-panel-eyebrow">03 / ACADEMICS</span>
                  <h3>Foundational Roots</h3>
                  <p>
                    Computer Science graduate from <strong>Universitas Negeri Malang</strong>. Blending algorithms and database theory with active, real-world product development, RAG embeddings, and full-stack software lifecycles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. UNCONVENTIONAL PROJECTS LIST */}
      <section id="projects" className="portfolio-section projects-section" aria-label="Selected Projects">
        <div className="section-container">
          <p className="eyebrow">SELECTED WORKS</p>
          <h2 className="section-title">Projects</h2>
          
          <div className="projects-list">
            {projectsData.map((project) => (
              <a 
                key={project.id}
                href={project.url}
                target={project.url === "#" ? undefined : "_blank"}
                rel={project.url === "#" ? undefined : "noopener noreferrer"}
                className={`project-row ${activeProject === project.id ? "project-row--active" : ""}`}
                onMouseEnter={() => setActiveProject(project.id)}
                onFocus={() => setActiveProject(project.id)}
                onPointerDown={(e) => {
                  openOnlyTap.current = e.pointerType !== "mouse" && activeProject !== project.id;
                }}
                onClick={(e) => {
                  if (project.url === "#" || openOnlyTap.current) e.preventDefault();
                  openOnlyTap.current = false;
                  setActiveProject(project.id);
                }}
              >
                <div className="project-row-header">
                  <div className="project-row-title-block">
                    <span className="project-row-num">{project.num}</span>
                    <h3 className="project-row-title">
                      {project.title}
                      {project.featured && <span className="featured-badge">Featured</span>}
                    </h3>
                  </div>
                  <div className="project-row-meta">
                    <span className="project-row-year">{project.year}</span>
                    <span className="project-row-arrow">↗</span>
                  </div>
                </div>
                <div className="project-row-body">
                  <div className="project-row-content">
                    <div>
                      <p className="project-row-desc">{project.desc}</p>
                      <div className="project-row-tags">
                        {project.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    </div>
                    <div className="project-row-media">
                      <img src={project.img} alt={project.title} className="project-row-img" />
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. EXPERIENCE ACCORDION SECTION */}
      <section id="experience" className="portfolio-section experience-section" aria-label="Professional Experience">
        <div className="section-container">
          <p className="eyebrow">CAREER PATH</p>
          <h2 className="section-title">Experience</h2>
          
          <div className="experience-accordion">
            {experienceData.map((exp, idx) => {
              const isActive = activeExp === idx;
              return (
                <div 
                  key={idx}
                  className={`experience-column ${isActive ? "experience-column--active" : ""}`}
                  onMouseEnter={() => setActiveExp(idx)}
                  onClick={() => setActiveExp(idx)}
                  onFocus={() => setActiveExp(idx)}
                  tabIndex={0}
                  aria-expanded={isActive}
                >
                  {/* Collapsed State layout details */}
                  <div className="exp-collapsed-indicator">
                    <span className="exp-num">{`0${idx + 1}`}</span>
                    <span className="exp-vert-company">{exp.companyShort}</span>
                  </div>

                  {/* Expanded Content layout details */}
                  <div className="exp-expanded-content">
                    <div className="exp-expanded-header">
                      <span className="exp-expanded-time">{exp.time}</span>
                      <span className="exp-expanded-company">{exp.company}</span>
                    </div>
                    
                    <div className="exp-expanded-body">
                      <h3 className="exp-expanded-role">{exp.role}</h3>
                      <p className="exp-expanded-desc">{exp.desc}</p>
                    </div>
                    
                    <div className="exp-expanded-footer">
                      <div className="exp-expanded-tags">
                        {exp.skills.map((skill) => (
                          <span key={skill} className="exp-expanded-tag-pill">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FOOTER / CONTACT SECTION */}
      <footer id="contact" className="portfolio-footer">
        <div className="section-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h2>ALVALENS<span>®</span></h2>
              <p>Architecting production-ready engines — from high-traffic microservices to RAG-powered AI platforms.</p>
            </div>
            <div className="footer-contact">
              <p className="eyebrow">GET IN TOUCH</p>
              <a href="mailto:alvalen.shafel04@gmail.com" className="email-link">alvalen.shafel04@gmail.com</a>
              <div className="social-links">
                <a href="https://github.com/Alvalens" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="https://www.linkedin.com/in/alvalen-shafel-8a081a254/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://www.instagram.com/alvalens_/" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="https://www.facebook.com/alvalen.shafel" target="_blank" rel="noopener noreferrer">Facebook</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Alvalens. All rights reserved.</p>
            <p>Built with Next.js, GSAP & Tailwind v4</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
