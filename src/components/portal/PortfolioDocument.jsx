import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Copy,
  Mail,
  Menu,
  X,
  Terminal,
  GraduationCap,
  Award,
  Sparkles,
  Send,
  Layers,
  RotateCcw,
} from "lucide-react";
import {
  PROFILE,
  NAV_ITEMS,
  TICKER_ITEMS,
  PROJECTS,
  SYSTEM_LAYERS,
  ABOUT_PILLARS,
  EXPERIENCE,
  LEADERSHIP,
  SKILL_GROUPS,
  EDUCATION,
  CREDENTIALS,
  BEYOND_CODE,
} from "../../data/portfolioData";
import CaseStudyModal from "./CaseStudyModal";

const REVEAL_EASE = [0.22, 1, 0.36, 1];

function Reveal({ children, className = "", delay = 0, as = "div", ...rest }) {
  const Component = motion[as] || motion.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.62, delay, ease: REVEAL_EASE }}
      {...rest}
    >
      {children}
    </Component>
  );
}

const maskLineVariants = {
  hidden: { y: "108%", opacity: 0 },
  visible: (idx) => ({
    y: "0%",
    opacity: 1,
    transition: { duration: 0.7, delay: idx * 0.08, ease: REVEAL_EASE },
  }),
};

function MaskedTitle({ lines, className = "section-title" }) {
  return (
    <motion.h2
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
    >
      {lines.map((line, idx) => (
        <span key={idx} className="mask-line">
          <motion.span
            className="mask-inner"
            custom={idx}
            variants={maskLineVariants}
          >
            {line.accent ? <em>{line.text}</em> : line.text}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

function SectionHeader({ number, label, kicker, lines, aside }) {
  return (
    <>
      <Reveal className="section-rail">
        <span className="section-rail-num">{number}</span>
        <span className="section-rail-label">{label}</span>
        <span className="section-rail-line" aria-hidden="true" />
      </Reveal>
      <div className="section-head">
        <div>
          {kicker && (
            <Reveal as="p" className="section-kicker">
              {kicker}
            </Reveal>
          )}
          <MaskedTitle lines={lines} />
        </div>
        {aside && (
          <Reveal delay={0.1} className="section-aside">
            <p>{aside}</p>
          </Reveal>
        )}
      </div>
    </>
  );
}

function ChennaiClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const format = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        setTime(formatted);
      } catch {
        setTime("");
      }
    };
    format();
    const id = setInterval(format, 30000);
    return () => clearInterval(id);
  }, []);

  if (!time) return <span>{PROFILE.location.toUpperCase()}</span>;
  return (
    <span>
      {PROFILE.location.toUpperCase()} · IST {time}
    </span>
  );
}

function NextRecVisual({ project }) {
  return (
    <div className="project-media nextrec-media">
      <div className="browser-frame">
        <div className="browser-bar">
          <div className="browser-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="browser-url">{project.displayUrl}</span>
          <span className="browser-status">LIVE</span>
        </div>
        <div className="browser-viewport">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
          />
          <div className="browser-vignette" aria-hidden="true" />
        </div>
      </div>
      <div className="media-caption">
        <span>PRODUCT PREVIEW</span>
        <span>01 / WEB PLATFORM</span>
      </div>
    </div>
  );
}

function LocLangVisual({ project }) {
  const [activeCode, setActiveCode] = useState(project.translations[0].code);
  const active =
    project.translations.find((t) => t.code === activeCode) || project.translations[0];

  return (
    <div className="project-media loclang-media">
      <div className="translator-panel">
        <div className="translator-bar">
          <div className="browser-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="translator-bar-title">loclang / inference-preview</span>
          <span className="translator-status">
            <i aria-hidden="true" /> READY
          </span>
        </div>

        <div className="translator-body">
          <div className="translator-box">
            <div className="translator-box-label">
              <span>ENGLISH</span>
              <span>SOURCE · EN</span>
            </div>
            <p className="translator-source">Words connect worlds.</p>
          </div>

          <div className="translator-divider" aria-hidden="true">
            <span className="translator-line" />
            <span className="translator-model-pill">IndicTrans2 · LoRA</span>
            <span className="translator-line" />
          </div>

          <div className="translator-box translator-box-output">
            <div className="translator-box-label">
              <span>{active.label.toUpperCase()}</span>
              <span>TARGET · {active.code.toUpperCase()}</span>
            </div>
            <div className="translator-output-slot" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.p
                  key={active.code}
                  className="translator-output"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: REVEAL_EASE }}
                >
                  {active.output}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div
            className="translator-lang-switch"
            role="tablist"
            aria-label="Preview translation target language"
          >
            {project.translations.map((lang) => {
              const selected = lang.code === active.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={selected ? "lang-tab lang-tab-active" : "lang-tab"}
                  onClick={() => setActiveCode(lang.code)}
                >
                  {lang.native}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div className="media-caption">
        <span>INTERACTIVE PREVIEW</span>
        <span>02 / 5 INDIC LANGUAGES</span>
      </div>
    </div>
  );
}

function ProjectFeature({ project, reverse = false, onOpenCaseStudy }) {
  return (
    <Reveal
      as="article"
      className={reverse ? "project-feature project-feature-reverse" : "project-feature"}
    >
      <div className="project-feature-visual">
        {project.image ? (
          <NextRecVisual project={project} />
        ) : (
          <LocLangVisual project={project} />
        )}
      </div>

      <div className="project-feature-info">
        <div className="project-meta-row">
          <span className="project-index-tag">
            {project.number} / {project.type.toUpperCase()}
          </span>
          <span className="project-year">{project.year}</span>
        </div>

        <h3 className="project-title">{project.name}</h3>
        <p className="project-summary">{project.summary}</p>
        <p className="project-desc">{project.description}</p>

        <dl className="project-specs">
          {project.highlights.map((item) => (
            <div key={item.label} className="project-spec-row">
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="chip-row" aria-label={`${project.name} technologies`}>
          {project.stack.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-actions">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={
                link.primary ? "btn btn-primary btn-sm" : "btn btn-ghost btn-sm"
              }
            >
              {link.label}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ))}
          <button
            type="button"
            className="btn btn-architecture btn-sm"
            onClick={() => onOpenCaseStudy(project)}
          >
            <Layers size={14} aria-hidden="true" />
            Architecture
          </button>
        </div>
      </div>
    </Reveal>
  );
}

function EmailComposer() {
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");

  const buildPayload = () => {
    const cleanSubject = subject.trim() || "Hello Priyaranjan — Portfolio Inquiry";
    const lines = [];
    if (message.trim()) lines.push(message.trim());
    if (senderName.trim()) lines.push(`\n— ${senderName.trim()}`);
    const body = lines.join("\n") || "Hi Priyaranjan,\n\nI'd love to connect about...";
    return { cleanSubject, body };
  };

  const getMailtoHref = () => {
    const { cleanSubject, body } = buildPayload();
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(body)}`;
  };

  const getGmailHref = () => {
    const { cleanSubject, body } = buildPayload();
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = getMailtoHref();
    setFeedback("Opening your mail app with your draft ready.");
    setTimeout(() => setFeedback(""), 4500);
  };

  return (
    <form className="composer-panel" onSubmit={handleSubmit} aria-label="Compose an email">
      <div className="composer-header">
        <div className="composer-header-left">
          <Terminal size={13} aria-hidden="true" />
          <span>compose / message.eml</span>
        </div>
        <span className="composer-to">TO: {PROFILE.email}</span>
      </div>

      <div className="composer-body">
        <div className="composer-row">
          <label htmlFor="composer-name">NAME</label>
          <input
            id="composer-name"
            type="text"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
          />
        </div>
        <div className="composer-row">
          <label htmlFor="composer-subject">SUBJECT</label>
          <input
            id="composer-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Role, collaboration, or project idea"
          />
        </div>
        <div className="composer-row composer-row-area">
          <label htmlFor="composer-message">MESSAGE</label>
          <textarea
            id="composer-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a quick note — opens pre-filled in your mail client or Gmail."
          />
        </div>

        <div className="composer-actions">
          <button type="submit" className="btn btn-primary btn-sm">
            <Send size={14} aria-hidden="true" />
            Open Mail App
          </button>
          <a
            href={getGmailHref()}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setFeedback("Opening Gmail compose in a new tab.");
              setTimeout(() => setFeedback(""), 4000);
            }}
          >
            Compose in Gmail
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        {feedback && (
          <p className="composer-feedback" role="status" aria-live="polite">
            {feedback}
          </p>
        )}
      </div>
    </form>
  );
}

export default function PortfolioDocument() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [readProgress, setReadProgress] = useState(0);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);

  // Close mobile nav on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Active navbar section tracking
  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -52% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Reading progress hairline below sticky navbar
  useEffect(() => {
    let raf = 0;
    const sync = () => {
      const home = document.getElementById("home");
      if (!home) return;
      const startY = home.getBoundingClientRect().top + window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight - startY,
        1
      );
      const current = Math.max(0, window.scrollY - startY);
      setReadProgress(Math.min(Math.max(current / maxScroll, 0), 1));
    };

    const onScroll = () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          sync();
        });
      }
    };

    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", sync);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const scrollToSection = (e, selector) => {
    const target = document.querySelector(selector);
    if (!target) return;
    e.preventDefault();
    setMenuOpen(false);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.__portfolioLenis && !reduced) {
      window.__portfolioLenis.scrollTo(target, { offset: -72, duration: 0.95 });
    } else {
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  };

  const replayPortal = () => {
    setMenuOpen(false);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.__portfolioLenis && !reduced) {
      window.__portfolioLenis.scrollTo(0, { duration: 1.3 });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <div className="portfolio-doc" id="home">
      {/* Top sticky navigation with active indicator & reading progress hairline */}
      <header className="topbar">
        <a
          className="wordmark"
          href="#home"
          onClick={(e) => scrollToSection(e, "#home")}
          aria-label="Priyaranjan R., back to top of portfolio"
        >
          {PROFILE.monogram}
          <span>.</span>
        </a>

        <nav
          className={menuOpen ? "nav-links nav-links-open" : "nav-links"}
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={isActive ? "nav-link nav-link-active" : "nav-link"}
                onClick={(e) => scrollToSection(e, item.href)}
                aria-current={isActive ? "location" : undefined}
              >
                <span className="nav-num">{item.number}</span>
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    className="nav-active-indicator"
                    layoutId="nav-active-line"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="topbar-right">
          <a
            href="#contact"
            className="topbar-cta"
            onClick={(e) => scrollToSection(e, "#contact")}
          >
            Let&apos;s talk
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div
          className="read-progress"
          style={{ transform: `scaleX(${readProgress})` }}
          aria-hidden="true"
        />
      </header>

      <main id="main-content">
        {/* ─── HERO ─── Always rendered visibly at opacity: 1 for crisp laptop preview */}
        <section className="hero-section" aria-labelledby="hero-heading">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />

          <div className="container hero-container">
            <div className="hero-main">
              <div className="hero-copy">
                <div className="status-pill">
                  <span className="status-dot" aria-hidden="true" />
                  <span>{PROFILE.availability}</span>
                </div>

                <div className="hero-identity">
                  <span className="hero-name">{PROFILE.name.toUpperCase()}</span>
                  <div className="hero-roles">
                    {PROFILE.roles.map((role, idx) => (
                      <React.Fragment key={role}>
                        <span>{role}</span>
                        {idx < PROFILE.roles.length - 1 && (
                          <span className="role-sep" aria-hidden="true">
                            /
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <h1 id="hero-heading" className="hero-headline">
                  I BUILD
                  <br />
                  THINGS THAT
                  <br />
                  <em>MOVE IDEAS.</em>
                </h1>

                <p className="hero-description">
                  I&apos;m Priyaranjan — a Computer Science student who moves between
                  product interfaces, backend systems and applied AI to turn complex
                  ideas into useful software.
                </p>

                <div className="hero-actions">
                  <a
                    href="#work"
                    className="btn btn-primary"
                    onClick={(e) => scrollToSection(e, "#work")}
                  >
                    Explore my work
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="btn btn-ghost"
                    onClick={(e) => scrollToSection(e, "#contact")}
                  >
                    Get in touch
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Refined Terminal Profile Panel — No profile photograph */}
              <aside className="profile-terminal" aria-label="Developer profile summary">
                <div className="terminal-topbar">
                  <div className="browser-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="terminal-path">priyaranjan@portal:~</span>
                  <span className="terminal-badge">ONLINE</span>
                </div>

                <div className="terminal-content">
                  <p className="terminal-cmd">
                    <span className="prompt">$</span> whoami
                  </p>
                  <div className="terminal-identity">
                    <h2>{PROFILE.name}</h2>
                    <p>
                      Multidisciplinary software engineer building across product,
                      backend, and applied intelligence.
                    </p>
                  </div>

                  <div className="terminal-divider" aria-hidden="true" />

                  <dl className="terminal-kv">
                    <div>
                      <dt>FOCUS</dt>
                      <dd>Full-Stack · Backend</dd>
                    </div>
                    <div>
                      <dt>AI / ML</dt>
                      <dd>NLP · OCR · Systems</dd>
                    </div>
                    <div>
                      <dt>EDUCATION</dt>
                      <dd>{PROFILE.educationShort}</dd>
                    </div>
                    <div>
                      <dt>BASE</dt>
                      <dd>{PROFILE.location}</dd>
                    </div>
                  </dl>

                  <div className="terminal-footer">
                    <span className="prompt">$</span>
                    <span className="terminal-footer-text">ready_for_next_build</span>
                    <span className="terminal-cursor" aria-hidden="true" />
                  </div>
                </div>
              </aside>
            </div>

            <div className="hero-bottom-bar">
              <ChennaiClock />
              <span>B.TECH CSE · 2023 — 2027</span>
              <a
                href="#work"
                className="hero-scroll-cue"
                onClick={(e) => scrollToSection(e, "#work")}
              >
                SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>

        {/* ─── Subtle Domain Ticker ─── */}
        <div className="domain-ticker" aria-label="Engineering domains">
          <div className="ticker-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="ticker-group" aria-hidden={dup === 1}>
                {TICKER_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="ticker-item">
                    {item}
                    <i aria-hidden="true">·</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ─── 01 SELECTED WORK (EXACTLY TWO PROJECTS) ─── */}
        <section className="content-section section-dark" id="work" aria-label="Selected projects">
          <div className="container">
            <SectionHeader
              number="01"
              label="SELECTED WORK"
              kicker="TWO BUILDS, END TO END"
              lines={[
                { text: "IDEAS, BUILT" },
                { text: "INTO REALITY.", accent: true },
              ]}
              aside="Two focused projects representing how I approach engineering: thoughtful product architecture paired with practical intelligent systems."
            />

            <div className="projects-stack">
              {PROJECTS.map((project, index) => (
                <ProjectFeature
                  key={project.id}
                  project={project}
                  reverse={index === 1}
                  onOpenCaseStudy={setSelectedCaseStudy}
                />
              ))}
            </div>

            <Reveal className="work-github-strip">
              <span>More experiments, scripts and coursework live on GitHub.</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-accent-link"
              >
                Browse GitHub
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </section>

        {/* ─── 02 ABOUT ─── */}
        <section className="content-section section-forest" id="about" aria-label="About Priyaranjan">
          <div className="container">
            <Reveal className="section-rail">
              <span className="section-rail-num">02</span>
              <span className="section-rail-label">ABOUT</span>
              <span className="section-rail-line" aria-hidden="true" />
            </Reveal>

            <div className="about-grid">
              <div className="about-left">
                <Reveal as="p" className="section-kicker">
                  CURIOUS BY DEFAULT
                </Reveal>
                <MaskedTitle
                  lines={[
                    { text: "I LIKE TO" },
                    { text: "UNDERSTAND" },
                    { text: "THE WHOLE", accent: true },
                    { text: "SYSTEM.", accent: true },
                  ]}
                />

                <Reveal delay={0.12} className="system-stack" aria-label="Engineering layers">
                  <div className="system-stack-label">SYSTEM ARCHITECTURE VIEW</div>
                  {SYSTEM_LAYERS.map((layer) => (
                    <div key={layer.index} className="system-layer">
                      <span className="layer-index">{layer.index}</span>
                      <div className="layer-copy">
                        <strong>{layer.name}</strong>
                        <span>{layer.detail}</span>
                      </div>
                    </div>
                  ))}
                </Reveal>
              </div>

              <div className="about-right">
                <Reveal>
                  <p className="about-lead">
                    From the first interface pixel down to the database schema, sensor
                    stream and model weights, I care about how the pieces fit together.
                  </p>
                  <p className="about-body">
                    I&apos;m a final-year B.Tech Computer Science and Engineering student
                    at SASTRA Deemed University (2023–2027 expected). Rather than staying
                    inside a single layer, I enjoy following a problem wherever it leads —
                    designing a clean frontend workflow, structuring the REST API and
                    relational data model underneath, and integrating applied AI when it
                    genuinely adds capability.
                  </p>
                  <p className="about-body">
                    Across internships and personal builds, I&apos;ve shipped full-stack
                    products, fine-tuned multilingual translation models, evaluated OCR
                    extraction pipelines, and analyzed live industrial motor telemetry.
                    I value clear thinking, dependable systems, and end-to-end ownership.
                  </p>
                </Reveal>

                <Reveal delay={0.1} className="pillars-grid">
                  {ABOUT_PILLARS.map((pillar) => (
                    <div key={pillar.number} className="pillar-card">
                      <span className="pillar-num">{pillar.number}</span>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.description}</p>
                    </div>
                  ))}
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 03 EXPERIENCE TIMELINE ─── */}
        <section
          className="content-section section-dark"
          id="experience"
          aria-label="Professional experience"
        >
          <div className="container">
            <SectionHeader
              number="03"
              label="EXPERIENCE"
              kicker="APPLIED ENGINEERING TIMELINE"
              lines={[
                { text: "LEARN BY" },
                { text: "BUILDING.", accent: true },
              ]}
              aside="Three internships across applied AI, modular backend software, and real-time industrial systems — plus leading SASTRA's Robotics Club."
            />

            <div className="timeline">
              {EXPERIENCE.map((item, idx) => (
                <Reveal key={item.company} delay={idx * 0.06} className="timeline-item">
                  <div className="timeline-marker" aria-hidden="true">
                    <span className="timeline-dot" />
                  </div>
                  <div className="timeline-date">
                    <strong>{item.period}</strong>
                    <span>{item.location}</span>
                  </div>
                  <article className="timeline-card">
                    <div className="timeline-card-head">
                      <div>
                        <span className="timeline-domain">{item.domain}</span>
                        <h3>{item.role}</h3>
                        <p className="timeline-company">{item.company}</p>
                      </div>
                      <span className="timeline-num">{item.number}</span>
                    </div>
                    <ul className="timeline-bullets">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    <div className="chip-row">
                      {item.tags.map((tag) => (
                        <span key={tag} className="chip chip-muted">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Leadership Achievement */}
            <Reveal className="leadership-banner">
              <div className="leadership-icon" aria-hidden="true">
                <Sparkles size={18} />
              </div>
              <div className="leadership-copy">
                <span className="leadership-label">{LEADERSHIP.label}</span>
                <h3>
                  {LEADERSHIP.role} — <em>{LEADERSHIP.organization}</em>
                </h3>
                <p>{LEADERSHIP.description}</p>
              </div>
              <div className="chip-row leadership-tags">
                {LEADERSHIP.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─── 04 TECHNICAL CAPABILITIES ─── */}
        <section
          className="content-section section-forest"
          id="stack"
          aria-label="Technical capabilities"
        >
          <div className="container">
            <SectionHeader
              number="04"
              label="TECHNICAL CAPABILITIES"
              kicker="TOOLS ACROSS THE STACK"
              lines={[
                { text: "BUILT FOR" },
                { text: "REAL SYSTEMS.", accent: true },
              ]}
              aside="Clearly separated engineering domains — no arbitrary percentages or progress bars, just the technologies I actively build with."
            />

            <div className="skills-table">
              {SKILL_GROUPS.map((group, idx) => (
                <Reveal key={group.number} delay={idx * 0.05} className="skill-row">
                  <div className="skill-row-head">
                    <span className="skill-row-num">{group.number}</span>
                    <div>
                      <h3>{group.title}</h3>
                      <span>{group.subtitle}</span>
                    </div>
                  </div>
                  <div className="skill-items">
                    {group.items.map((item) => (
                      <span key={item} className="skill-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 05 EDUCATION & CREDENTIALS ─── */}
        <section
          className="content-section section-dark"
          id="credentials"
          aria-label="Education and credentials"
        >
          <div className="container">
            <Reveal className="section-rail">
              <span className="section-rail-num">05</span>
              <span className="section-rail-label">EDUCATION &amp; CREDENTIALS</span>
              <span className="section-rail-line" aria-hidden="true" />
            </Reveal>

            <div className="credentials-grid">
              <div className="credentials-left">
                <Reveal as="p" className="section-kicker">
                  FOUNDATIONS
                </Reveal>
                <MaskedTitle
                  lines={[
                    { text: "ALWAYS" },
                    { text: "LEARNING.", accent: true },
                  ]}
                />

                <Reveal delay={0.08} className="education-feature">
                  <div className="education-badge" aria-hidden="true">
                    <GraduationCap size={20} />
                  </div>
                  <div className="education-copy">
                    <span className="education-period">{EDUCATION.period}</span>
                    <h3>{EDUCATION.degree}</h3>
                    <p>{EDUCATION.institution}</p>
                    <span className="education-location">{EDUCATION.location}</span>
                  </div>
                </Reveal>
              </div>

              <div className="credentials-list">
                {CREDENTIALS.map((cert, idx) => (
                  <Reveal key={cert.title} delay={idx * 0.05} className="credential-row">
                    <span className="credential-num">{cert.number}</span>
                    <div className="credential-info">
                      <span className="credential-cat">{cert.category}</span>
                      <h3>{cert.title}</h3>
                      <p>{cert.issuer}</p>
                    </div>
                    <Award className="credential-icon" size={18} aria-hidden="true" />
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal className="beyond-strip">
              <span className="beyond-label">OUTSIDE THE TERMINAL</span>
              <div className="beyond-items">
                {BEYOND_CODE.map((interest) => (
                  <span key={interest} className="beyond-chip">
                    {interest}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─── 06 CONTACT ─── */}
        <section className="content-section contact-section" id="contact" aria-label="Contact">
          <div className="container">
            <Reveal className="section-rail">
              <span className="section-rail-num">06</span>
              <span className="section-rail-label">CONTACT</span>
              <span className="section-rail-line" aria-hidden="true" />
            </Reveal>

            <div className="contact-grid">
              <div className="contact-left">
                <Reveal as="p" className="section-kicker">
                  OPEN CHANNEL
                </Reveal>
                <MaskedTitle
                  className="contact-headline"
                  lines={[
                    { text: "LET'S MAKE" },
                    { text: "IT HAPPEN.", accent: true },
                  ]}
                />
                <Reveal delay={0.1}>
                  <p className="contact-intro">
                    Building a product, scaling a backend system, or exploring applied
                    AI? Send a note directly or compose a message right here.
                  </p>

                  <div className="contact-email-box">
                    <a href={`mailto:${PROFILE.email}`} className="contact-email-link">
                      <Mail size={18} aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      className="copy-email-btn"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                    >
                      {copiedEmail ? (
                        <>
                          <Check size={14} aria-hidden="true" />
                          COPIED
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" />
                          COPY
                        </>
                      )}
                    </button>
                  </div>

                  <div className="contact-meta-links">
                    <a href={PROFILE.github} target="_blank" rel="noreferrer">
                      GITHUB <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                      LINKEDIN <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <a href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}>
                      {PROFILE.phone}
                    </a>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.12} className="contact-right">
                <EmailComposer />
              </Reveal>
            </div>

            <footer className="site-footer">
              <a
                className="wordmark"
                href="#home"
                onClick={(e) => scrollToSection(e, "#home")}
              >
                {PROFILE.monogram}
                <span>.</span>
              </a>
              <span className="footer-note">
                © {new Date().getFullYear()} {PROFILE.name} — BUILT WITH RESTRAINT &amp;
                CURIOSITY.
              </span>
              <div className="footer-actions">
                <button
                  type="button"
                  className="footer-replay"
                  onClick={replayPortal}
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  REPLAY PORTAL
                </button>
                <a
                  href="#home"
                  className="footer-top"
                  onClick={(e) => scrollToSection(e, "#home")}
                >
                  BACK TO TOP ↑
                </a>
              </div>
            </footer>
          </div>
        </section>
      </main>

      {/* Interactive Architecture Case-Study Drawer */}
      <CaseStudyModal
        project={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />
    </div>
  );
}
