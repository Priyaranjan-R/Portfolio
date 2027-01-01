import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";

const PROFILE = {
  name: "Priyaranjan R",
  location: "Chennai, India",
  phone: "+91 9790758254",
  email: "rpriyaranjan63@gmail.com",
  linkedin: "https://linkedin.com/in/priyaranjan-r-31885127a",
  github: "https://github.com/Priyaranjan-R",
  portfolio: "https://priyaranjanr-portfolio.netlify.app/",
};

const projects = [
  {
    number: "01",
    name: "NextRec",
    type: "FULL-STACK PRODUCT",
    year: "2026",
    description:
      "A discovery and tracking platform for anime, movies, TV shows and games. Built around thoughtful recommendations, personal libraries and a backend designed to keep the experience coherent.",
    details: [
      "REST APIs and JWT-based authentication",
      "Watchlists, favorites, reviews and relational data modelling",
      "Weighted recommendations using genres, ratings, favorites and media-type matches",
    ],
    stack: ["React", "Node.js", "Express.js", "PostgreSQL", "Prisma"],
    image: "/nextrec-preview.jpg",
    imageAlt: "NextRec recommendation platform interface",
    live: "https://nextrec.netlify.app/",
    source: "https://github.com/Priyaranjan-R/NextRec",
  },
  {
    number: "02",
    name: "LocLang",
    type: "MULTILINGUAL AI / NLP",
    year: "2026",
    description:
      "An English-to-Indic translation project built by fine-tuning a LoRA adapter on ai4bharat/indictrans2-en-indic-1B. Designed to make natural translation across Indian languages more accessible.",
    details: [
      "Supports Tamil, Hindi, Telugu, Malayalam and Kannada",
      "Curated parallel data with base, casual and self-distilled examples",
      "Applied IndicProcessor preprocessing and deployed a public Gradio demo",
    ],
    stack: ["Python", "PyTorch", "Hugging Face", "Transformers", "LoRA"],
    live: "https://huggingface.co/spaces/romeo7/LocLang-Demo",
    model: "https://huggingface.co/romeo7/LocLang",
  },
];

const experience = [
  {
    number: "01",
    role: "AI/ML Developer Intern",
    company: "Ecosoft Zolutions Pvt. Ltd.",
    period: "DEC 2025",
    location: "Chennai, India",
    bullets: [
      "Evaluated PaddleOCR and Nanonets OCR workflows and selected a Python-based pipeline for further development.",
      "Integrated AI-powered interpretation to convert extracted vehicle diagnostic fault codes into readable insights.",
    ],
  },
  {
    number: "02",
    role: "Software Development Intern",
    company: "Celcom Solutions",
    period: "NOV 2025",
    location: "Chennai, India",
    bullets: [
      "Solved Java programming tasks involving algorithmic problem-solving, data structures and logical implementation.",
      "Reviewed existing Java code and contributed structured, modular code aligned with assigned specifications.",
    ],
  },
  {
    number: "03",
    role: "Summer Intern",
    company: "Innospace Automation Services Pvt. Ltd.",
    period: "JUN — JUL 2025",
    location: "Chennai, India",
    bullets: [
      "Built real-time industrial motor monitoring dashboards using Python, JavaScript and Matplotlib.",
      "Applied FFT-based and per-cycle frequency analysis to live sensor data streamed over MQTT for predictive fault detection.",
    ],
  },
];

const skillGroups = [
  {
    number: "01",
    title: "Programming languages",
    note: "THE BUILDING BLOCKS",
    items: ["Python", "C++", "C", "Java", "JavaScript", "TypeScript"],
  },
  {
    number: "02",
    title: "Backend & databases",
    note: "THE SYSTEMS LAYER",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Prisma ORM",
    ],
  },
  {
    number: "03",
    title: "AI / ML & systems",
    note: "THE INTELLIGENCE LAYER",
    items: [
      "PyTorch",
      "Hugging Face",
      "Transformers",
      "LoRA",
      "PaddleOCR",
      "Scikit-learn",
      "XGBoost",
      "MQTT",
      "FFT Analysis",
    ],
  },
  {
    number: "04",
    title: "Frontend & tools",
    note: "THE EXPERIENCE LAYER",
    items: ["React", "HTML", "CSS", "Git", "GitHub", "Docker", "Linux"],
  },
];

const certifications = [
  {
    name: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
    issuer: "Oracle University",
    type: "AI FOUNDATIONS",
  },
  {
    name: "Programming, Data Structures & Algorithms using Python",
    issuer: "NPTEL",
    type: "COMPUTER SCIENCE",
  },
  {
    name: "Frontend Developer (React)",
    issuer: "HackerRank",
    type: "WEB DEVELOPMENT",
  },
  {
    name: "Master Program in Full Stack Development",
    issuer: "FITA Academy",
    type: "FULL-STACK DEVELOPMENT",
  },
];

const interests = ["Football", "Gaming", "Anime & manga", "Robotics", "Building things"];

function Arrow({ diagonal = true }) {
  return <span className="arrow-mark" aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function MatrixRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let drops = [];
    let frame = 0;
    let running = true;
    const characters = "01アイウエオカキクケコサシスセソタチツテトナニヌネノ";

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      drops = Array.from(
        { length: Math.ceil(width / 24) },
        () => Math.random() * (height / 16) * -1
      );
    };

    const draw = () => {
      if (!running || document.hidden) {
        frame = requestAnimationFrame(draw);
        return;
      }

      context.fillStyle = "rgba(2, 8, 4, 0.13)";
      context.fillRect(0, 0, width, height);
      context.font = "12px ui-monospace, SFMono-Regular, monospace";

      drops.forEach((drop, index) => {
        const char = characters[Math.floor(Math.random() * characters.length)];
        const bright = Math.random() > 0.988;
        context.fillStyle = bright ? "rgba(198,255,176,.96)" : "rgba(104,255,93,.42)";
        context.fillText(char, index * 24, drop * 16);

        if (drop * 16 > height && Math.random() > 0.978) {
          drops[index] = Math.random() * -12;
        } else {
          drops[index] += 0.32 + Math.random() * 0.34;
        }
      });

      frame = requestAnimationFrame(draw);
    };

    resize();
    if (reducedMotion) {
      context.fillStyle = "rgba(2, 8, 4, 1)";
      context.fillRect(0, 0, width, height);
      context.font = "12px ui-monospace, monospace";
      drops.forEach((drop, index) => {
        context.fillStyle = "rgba(104,255,93,.22)";
        context.fillText("01 10 01", index * 24, Math.abs(drop * 16) % height);
      });
    } else {
      draw();
    }

    const onVisibility = () => {
      if (!document.hidden && !reducedMotion && !frame) draw();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", resize);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="matrix-canvas" aria-hidden="true" />;
}

function ProjectArtwork({ project }) {
  if (project.image) {
    return (
      <div className="project-visual nextrec-visual">
        <img src={project.image} alt={project.imageAlt} loading="lazy" />
        <div className="visual-index">NEXTREC / PRODUCT PREVIEW</div>
      </div>
    );
  }

  return (
    <div className="project-visual loclang-visual" aria-label="LocLang language translation preview">
      <div className="translation-window">
        <div className="translation-window-bar">
          <span /><span /><span />
          <small>LOCLANG / TRANSLATION ENGINE</small>
        </div>
        <div className="translation-flow">
          <div className="language-block">
            <small>ENGLISH / INPUT</small>
            <strong>Words connect<br />worlds.</strong>
            <span>→ English</span>
          </div>
          <div className="translation-arrow">↘</div>
          <div className="language-block output-block">
            <small>INDIC / OUTPUT</small>
            <strong>வார்த்தைகள்<br />உலகங்களை<br />இணைக்கின்றன.</strong>
            <span>→ தமிழ்</span>
          </div>
        </div>
        <div className="translation-footer">
          <span>INDICTRANS2 · LORA</span>
          <span className="live-pulse">MODEL READY</span>
        </div>
      </div>
      <div className="lang-orbit orbit-one">தமிழ்</div>
      <div className="lang-orbit orbit-two">हिन्दी</div>
      <div className="lang-orbit orbit-three">తెలుగు</div>
      <div className="visual-index">LOCLANG / MODEL PREVIEW</div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card reveal">
      <ProjectArtwork project={project} />
      <div className="project-content">
        <div className="project-meta">
          <span>{project.number} / {project.type}</span>
          <span>{project.year}</span>
        </div>
        <div className="project-title-row">
          <h3>{project.name}</h3>
          <span className="project-orb" aria-hidden="true"><Arrow /></span>
        </div>
        <p className="project-description">{project.description}</p>
        <ul className="project-details">
          {project.details.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>
        <div className="tag-list">
          {project.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
        <div className="project-links">
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer">
              {project.name === "NextRec" ? "LIVE PRODUCT" : "LIVE DEMO"} <Arrow />
            </a>
          )}
          {project.source && (
            <a href={project.source} target="_blank" rel="noreferrer">SOURCE CODE <Arrow /></a>
          )}
          {project.model && (
            <a href={project.model} target="_blank" rel="noreferrer">MODEL <Arrow /></a>
          )}
        </div>
      </div>
    </article>
  );
}

function PortfolioDocument({ menuOpen, closeMenu, setMenuOpen }) {
  const navItems = [
    ["01", "WORK", "#work"],
    ["02", "ABOUT", "#about"],
    ["03", "EXPERIENCE", "#experience"],
    ["04", "STACK", "#stack"],
    ["05", "CONTACT", "#contact"],
  ];

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-document" id="home">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Priyaranjan, home">
          PR<span>.</span>
        </a>
        <nav className={menuOpen ? "navigation navigation-open" : "navigation"} aria-label="Main navigation">
          {navItems.map(([number, label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>
              <small>{number}</small>{label}
            </a>
          ))}
        </nav>
        <a
          className="top-contact"
          href="https://mail.google.com/mail/?view=cm&fs=1&to=rpriyaranjan63%40gmail.com"
          target="_blank"
          rel="noreferrer"
        >
          LET'S TALK <Arrow />
        </a>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        >
          {menuOpen ? "CLOSE −" : "MENU +"}
        </button>
      </header>

      <main id="main-content">
        <section className="hero section-pad" aria-labelledby="hero-title">
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow reveal"><span className="eyebrow-dot" /> OPEN TO BUILDING WHAT'S NEXT</div>
              <p className="hero-role reveal">FULL-STACK SOFTWARE <i>/</i> BACKEND <i>/</i> AI & ML</p>
              <h1 id="hero-title" className="reveal">
                I BUILD<br />
                <span>THINGS THAT</span><br />
                <em>MOVE IDEAS.</em>
              </h1>
              <p className="hero-intro reveal">
                I'm Priyaranjan — a Computer Science student who moves between product interfaces,
                backend systems and applied AI to turn complex ideas into useful software.
              </p>
              <div className="hero-actions reveal">
                <a className="button button-primary" href="#work">EXPLORE MY WORK <Arrow /></a>
                <a className="button button-quiet" href="#contact">GET IN TOUCH <Arrow /></a>
              </div>
            </div>

            <aside className="hero-console reveal" aria-label="Developer profile summary">
              <div className="console-top">
                <div className="console-lights"><i /><i /><i /></div>
                <span>PROFILE / 001</span>
                <span>LIVE</span>
              </div>
              <div className="console-body">
                <p className="console-command"><span>$</span> whoami</p>
                <h2>Priyaranjan R.</h2>
                <p className="console-subtitle">Software engineer in the making.<br />Builder by curiosity.</p>
                <div className="console-rule" />
                <div className="console-row"><span>FOCUS</span><b>Full-stack · Backend</b></div>
                <div className="console-row"><span>EXPLORE</span><b>AI / ML · Systems</b></div>
                <div className="console-row"><span>EDUCATION</span><b>SASTRA · B.Tech CSE</b></div>
                <div className="console-bottom"><span className="live-pulse" /> CURRENTLY BUILDING</div>
              </div>
            </aside>
          </div>
          <div className="hero-foot reveal">
            <span>CHENNAI, INDIA</span>
            <span>2023 — 2027 / B.TECH COMPUTER SCIENCE</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        <div className="ticker" aria-label="Areas of work">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, index) => (
              <div className="ticker-set" key={index} aria-hidden={index === 1}>
                {["SOFTWARE ENGINEERING", "BACKEND SYSTEMS", "APPLIED AI / ML", "FULL-STACK PRODUCTS", "REAL-TIME ANALYTICS"].map((label) => (
                  <span key={label}>{label}<i>✳</i></span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="work section-pad" id="work">
          <div className="section-index reveal"><span>01</span> / SELECTED WORK <i /></div>
          <div className="section-heading">
            <div>
              <p className="section-kicker reveal">A SMALL WINDOW INTO HOW I THINK.</p>
              <h2 className="section-title reveal">IDEAS, BUILT<br /><em>INTO REALITY.</em></h2>
            </div>
            <p className="section-aside reveal">
              Two projects that bring together the parts of engineering I enjoy most:
              building useful products and making intelligent systems practical.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard project={project} key={project.name} />)}
          </div>
          <div className="work-footer reveal">
            <span>MORE CODE, EXPERIMENTS AND OPEN-SOURCE WORK</span>
            <a href={PROFILE.github} target="_blank" rel="noreferrer">EXPLORE GITHUB <Arrow /></a>
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="section-index reveal"><span>02</span> / THE PERSON <i /></div>
          <div className="about-layout">
            <div className="about-heading">
              <p className="section-kicker reveal">CURIOUS BY DEFAULT. BUILDER BY CHOICE.</p>
              <h2 className="section-title reveal">I LIKE TO<br /><em>UNDERSTAND</em><br />THE WHOLE<br />SYSTEM.</h2>
            </div>
            <div className="about-copy reveal">
              <p className="about-lead">
                From the first line of code to the last moving part, I'm interested in how everything fits together.
              </p>
              <p>
                I'm a final-year B.Tech Computer Science and Engineering student at SASTRA Deemed University.
                I enjoy working across the stack: understanding a problem, modelling the data, designing
                the backend, building the interface and making the pieces work as one.
              </p>
              <p>
                My experience includes full-stack product development, multilingual AI tooling, OCR workflows
                and real-time industrial analytics. I value clean architecture, dependable engineering and
                learning by building.
              </p>
              <div className="education-card">
                <div className="education-icon">S</div>
                <div>
                  <small>EDUCATION / 2023 — 2027 (EXPECTED)</small>
                  <strong>B.Tech in Computer Science & Engineering</strong>
                  <span>SASTRA Deemed University · Kumbakonam, India</span>
                </div>
              </div>
            </div>
          </div>
          <div className="about-values">
            <div><span>01</span><strong>PRODUCT THINKING</strong><small>Start with the problem, not the tool.</small></div>
            <div><span>02</span><strong>SYSTEMS MINDSET</strong><small>Care about what happens underneath.</small></div>
            <div><span>03</span><strong>END-TO-END OWNERSHIP</strong><small>Take ideas through to working software.</small></div>
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <div className="section-index reveal"><span>03</span> / EXPERIENCE <i /></div>
          <div className="section-heading">
            <div>
              <p className="section-kicker reveal">LEARNING BEYOND THE CLASSROOM.</p>
              <h2 className="section-title reveal">LEARN BY<br /><em>BUILDING.</em></h2>
            </div>
            <p className="section-aside reveal">
              Different environments, different problems — each experience added another layer
              to how I approach software and engineering.
            </p>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-item reveal" key={item.number}>
                <div className="experience-number">{item.number}</div>
                <div className="experience-main">
                  <h3>{item.role}</h3>
                  <p className="experience-company">{item.company}</p>
                  <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                </div>
                <div className="experience-meta"><strong>{item.period}</strong><span>{item.location}</span></div>
              </article>
            ))}
          </div>
          <div className="leadership-card reveal">
            <div className="leadership-mark">R</div>
            <div>
              <small>STUDENT LEADERSHIP</small>
              <h3>Club Lead — Robotics Club</h3>
              <p>SASTRA Deemed University</p>
            </div>
            <span className="leadership-side">LEADERSHIP / COLLABORATION / ROBOTICS</span>
          </div>
        </section>

        <section className="stack section-pad" id="stack">
          <div className="section-index reveal"><span>04</span> / TECHNICAL TOOLKIT <i /></div>
          <div className="section-heading">
            <div>
              <p className="section-kicker reveal">THE RIGHT TOOL FOR THE RIGHT PROBLEM.</p>
              <h2 className="section-title reveal">A STACK THAT<br /><em>STAYS CURIOUS.</em></h2>
            </div>
            <p className="section-aside reveal">
              A practical toolkit spanning programming, application development, data, AI
              and the systems that connect them.
            </p>
          </div>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <article className="skill-group reveal" key={group.number}>
                <div className="skill-group-head">
                  <span>{group.number}</span>
                  <h3>{group.title}</h3>
                  <small>{group.note}</small>
                </div>
                <div className="skill-tags">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="credentials section-pad" id="credentials">
          <div className="section-index reveal"><span>05</span> / CREDENTIALS <i /></div>
          <div className="credentials-layout">
            <div>
              <p className="section-kicker reveal">PROOF OF PRACTICE. ROOM TO GROW.</p>
              <h2 className="section-title reveal">ALWAYS<br /><em>LEARNING.</em></h2>
              <p className="credentials-intro reveal">
                Formal learning alongside hands-on work — building a foundation and continuing to expand it.
              </p>
            </div>
            <div className="certification-list">
              {certifications.map((cert, index) => (
                <article className="certification-item reveal" key={cert.name}>
                  <span className="cert-number">0{index + 1}</span>
                  <div><small>{cert.type}</small><h3>{cert.name}</h3><p>{cert.issuer}</p></div>
                  <span className="cert-arrow">↗</span>
                </article>
              ))}
            </div>
          </div>
          <div className="beyond-code reveal">
            <span>WHEN I'M NOT BUILDING</span>
            <div>{interests.map((interest) => <b key={interest}>{interest}</b>)}</div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="section-index reveal"><span>06</span> / OPEN CHANNEL <i /></div>
          <div className="contact-layout">
            <div className="contact-heading reveal">
              <p className="section-kicker">HAVE A GOOD PROBLEM?</p>
              <h2>LET'S MAKE<br /><em>IT HAPPEN.</em></h2>
            </div>
            <div className="contact-copy reveal">
              <p>
                Interested in software engineering, backend systems, AI/ML or building something
                useful? I'm always open to meaningful conversations and opportunities.
              </p>
              <a
                className="contact-email"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=rpriyaranjan63%40gmail.com"
                target="_blank"
                rel="noreferrer"
              >
                rpriyaranjan63@gmail.com <Arrow />
              </a>
              <a className="contact-phone" href="tel:+919790758254">{PROFILE.phone}</a>
              <div className="social-links">
                <a href={PROFILE.github} target="_blank" rel="noreferrer">GITHUB <Arrow /></a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LINKEDIN <Arrow /></a>
                <a href="mailto:rpriyaranjan63@gmail.com">EMAIL <Arrow /></a>
              </div>
            </div>
          </div>
          <footer className="footer">
            <a className="wordmark" href="#home">PR<span>.</span></a>
            <span>DESIGNED WITH INTENT. BUILT WITH CURIOSITY.</span>
            <a href="#home">BACK TO TOP ↑</a>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default function App() {
  const entryRef = useRef(null);
  const enteredRef = useRef(false);
  const [entered, setEntered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [viewport, setViewport] = useState({
    width: typeof window === "undefined" ? 1440 : window.innerWidth,
    height: typeof window === "undefined" ? 900 : window.innerHeight,
  });
  const { scrollYProgress } = useScroll({
    target: entryRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const updateViewport = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", updateViewport, { passive: true });
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (value >= 0.999 && !enteredRef.current) {
      enteredRef.current = true;
      setEntered(true);
      requestAnimationFrame(() => window.scrollTo(0, 0));
    }
  });

  const startWidth = Math.min(viewport.width * (viewport.width < 700 ? 0.88 : 0.78), 1160);
  const startHeight = Math.min(viewport.height * (viewport.width < 700 ? 0.46 : 0.72), 720);
  const startX = (viewport.width - startWidth) / 2;
  const startY = (viewport.height - startHeight) / 2;
  const screenLeft = useTransform(scrollYProgress, [0, 1], [startX, 0]);
  const screenTop = useTransform(scrollYProgress, [0, 1], [startY, 0]);
  const screenWidth = useTransform(scrollYProgress, [0, 1], [startWidth, viewport.width]);
  const screenHeight = useTransform(scrollYProgress, [0, 1], [startHeight, viewport.height]);
  const screenRadius = useTransform(scrollYProgress, [0, 0.75, 1], [10, 4, 0]);
  const contentScale = useTransform(
    scrollYProgress,
    [0, 1],
    [Math.min(startWidth / viewport.width, startHeight / viewport.height), 1]
  );
  const contentOffsetX = useTransform(
    scrollYProgress,
    [0, 1],
    [(viewport.width - viewport.width * Math.min(startWidth / viewport.width, startHeight / viewport.height)) / 2, 0]
  );
  const shellOpacity = useTransform(scrollYProgress, [0, 0.55, 0.78], [1, 0.9, 0]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.28, 0.65], [1, 0.65, 0]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const shellStyle = {
    left: startX - 16,
    top: startY - 16,
    width: startWidth + 32,
    height: startHeight + 92,
  };
  const baseStyle = {
    left: startX - 42,
    top: startY + startHeight + 18,
    width: startWidth + 84,
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <section
        className={entered ? "entry-scroll entry-complete" : "entry-scroll"}
        ref={entryRef}
        aria-label="Portfolio entry"
      >
        <div className={entered ? "entry-stage entry-stage-complete" : "entry-stage"}>
          {!entered && <MatrixRain />}
          {!entered && (
            <>
              <div className="entry-meta" style={{ opacity: 1 }}>
                <span><i /> PR / DIGITAL PORTFOLIO</span>
                <span>SCROLL TO ENTER <b>↓</b></span>
              </div>
              <motion.div className="entry-caption" style={{ opacity: introOpacity }}>
                <small>WELCOME TO MY DIGITAL SPACE</small>
                <strong>BUILT WITH<br /><em>CURIOSITY.</em></strong>
                <span>ONE SCROLL TO EXPLORE</span>
              </motion.div>
              <motion.div className="laptop-shell" style={{ ...shellStyle, opacity: shellOpacity }}>
                <div className="laptop-bezel" />
                <div className="laptop-camera" />
                <div className="laptop-base">
                  <div className="trackpad" />
                  <div className="base-notch" />
                </div>
                <div className="laptop-reflection" />
              </motion.div>
              <motion.div className="entry-status" style={{ opacity: introOpacity }}>
                <span className="status-pulse" /> SYSTEM ONLINE
                <span>CHENNAI / INDIA</span>
              </motion.div>
              <div className="entry-progress"><motion.span style={{ scaleX: progressScale }} /></div>
            </>
          )}

          <motion.div
            className={entered ? "portal-screen portal-screen-complete" : "portal-screen"}
            style={entered ? undefined : {
              left: screenLeft,
              top: screenTop,
              width: screenWidth,
              height: screenHeight,
              borderRadius: screenRadius,
            }}
          >
            <motion.div
              className="portal-screen-content"
              style={{ x: contentOffsetX, scale: contentScale }}
            >
              <PortfolioDocument
                menuOpen={menuOpen}
                closeMenu={closeMenu}
                setMenuOpen={setMenuOpen}
              />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
