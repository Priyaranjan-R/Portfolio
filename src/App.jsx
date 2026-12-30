import React, { useEffect, useState } from "react";

const projects = [
  {
    n: "01", name: "NextRec", type: "PRODUCT · FULL-STACK",
    description: "A discovery platform for anime, films, series and games. Built around a typed API, relational data modelling and recommendation workflows.",
    stack: ["TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma"],
    image: "/nextrec-preview.jpg", imageAlt: "NextRec product interface",
    live: "https://nextrec.netlify.app/", code: "https://github.com/Priyaranjan-R/NextRec",
    featured: true
  },
  {
    n: "02", name: "NavX", type: "INTERACTIVE SYSTEMS",
    description: "A browser-based pathfinding visualizer that makes graph-search behaviour and route discovery tangible.",
    stack: ["React", "JavaScript", "Algorithms"],
    live: "https://navx-public.vercel.app/", code: "https://github.com/Priyaranjan-R/NavX",
    visual: "NAVX"
  },
  {
    n: "03", name: "Early-Onset AMD Prediction", type: "MACHINE LEARNING · ACADEMIC",
    description: "A collaborative undergraduate project exploring machine-learning approaches to classifying early-onset age-related macular degeneration from systemic health biomarkers. Exploratory work, not clinically validated.",
    stack: ["Python", "Scikit-learn", "Random Forest", "XGBoost"],
    visual: "RESEARCH"
  }
];

const experience = [
  { role: "AI Developer Intern", place: "Vibexio", period: "Internship", body: "Contributed to AI-assisted document-processing workflows. Implementation details are intentionally kept private under an NDA.", tags: ["Python", "AI", "Document processing"] },
  { role: "AI/ML Developer Intern", place: "Ecosoft Zolutions", period: "Internship", body: "Worked on applied OCR and document-understanding workflows, including evaluation of OCR tools and an OCR-based vehicle fault-detection project.", tags: ["Python", "OCR", "PaddleOCR"] },
  { role: "IoT Summer Intern", place: "Innospace Automation Services", period: "17 June – 11 July 2025", body: "Explored IoT technologies and contributed to industrial motor-current analysis and monitoring work involving sensor data, MQTT and signal processing.", tags: ["IoT", "Python", "MQTT", "FFT"] },
  { role: "Robotics Club Lead", place: "SASTRA Deemed University", period: "Student leadership", body: "Lead and support student robotics activities, collaborative technical work and hands-on learning.", tags: ["Robotics", "Leadership", "C++"] }
];

const skillGroups = [
  ["Programming", "Python", "C", "C++", "Java", "JavaScript", "TypeScript", "SQL"],
  ["Web & backend", "React", "Node.js", "Express", "FastAPI", "REST APIs", "Tailwind CSS"],
  ["AI & data", "Pandas", "NumPy", "Scikit-learn", "PaddleOCR", "OpenCV", "Transformers"],
  ["Systems & tools", "PostgreSQL", "MySQL", "MongoDB", "Prisma", "Linux", "Git", "MQTT"]
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("pr-theme") || "system"; } catch { return "system"; }
  });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      root.dataset.theme = dark ? "dark" : "light";
    };
    apply();
    try { localStorage.setItem("pr-theme", theme); } catch {}
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener?.("change", apply);
    return () => media.removeEventListener?.("change", apply);
  }, [theme]);

  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(node => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const cycleTheme = () => setTheme(current => current === "system" ? "dark" : current === "dark" ? "light" : "system");
  const themeLabel = theme === "system" ? "System theme" : theme === "dark" ? "Dark theme" : "Light theme";
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Priyaranjan home">PR<span>.</span></a>
        <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "×" : "☰"}</button>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          {[["About", "#about"], ["Experience", "#experience"], ["Work", "#work"], ["Toolkit", "#toolkit"]].map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <Arrow /></a>
        </nav>
        <button className="theme-toggle" onClick={cycleTheme} aria-label={`Change colour theme. Current: ${themeLabel}`} title={`Theme: ${themeLabel}`}>
          <span aria-hidden="true">{theme === "system" ? "◐" : theme === "dark" ? "☾" : "☀"}</span><span className="theme-word">{theme === "system" ? "Auto" : theme === "dark" ? "Dark" : "Light"}</span>
        </button>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="top">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> COMPUTER SCIENCE & ENGINEERING · SASTRA</div>
            <h1>Curious by nature.<br /><span className="accent-text">Builder</span> by choice<span className="accent-text">.</span></h1>
            <p className="hero-lede">I'm Priyaranjan — an engineer interested in the space between <strong>software, intelligent systems and the physical world.</strong></p>
            <p className="hero-note">I like understanding how things work, taking them apart, and building something useful from the pieces.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <span>↓</span></a>
              <a className="button button-quiet" href="https://mail.google.com/mail/?view=cm&fs=1&to=rpriyaranjan63%40gmail.com" target="_blank" rel="noreferrer">Start a conversation <Arrow /></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract orbital illustration representing connected engineering disciplines">
            <div className="art-grid" />
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <div className="orbit-core"><span>PR</span><i>.</i></div>
            <span className="orbit-label label-ai">AI / ML</span><span className="orbit-label label-code">CODE</span><span className="orbit-label label-robot">ROBOTICS</span>
            <span className="art-coordinate">13°N · 80°E<br />BUILD / EXPLORE</span>
          </div>
          <div className="hero-bottom">
            <span>INDEPENDENT THINKING. PRACTICAL BUILDING.</span>
            <a href="#about">SCROLL TO DISCOVER <span>↓</span></a>
          </div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner"><span className="strip-label">CURRENTLY EXPLORING</span><p>Applied AI <b>·</b> Product engineering <b>·</b> Robotics <b>·</b> Real-time systems</p></div>
        </section>

        <section className="section-wrap about-section section-pad" id="about">
          <div className="section-kicker reveal"><span>01 / ABOUT</span><span className="kicker-line" /></div>
          <div className="about-grid">
            <h2 className="display-heading reveal">I enjoy the<br />whole <em>problem.</em></h2>
            <div className="about-copy reveal">
              <p className="large-copy">From the first sketch to the last edge case — I'm interested in how all the pieces fit together.</p>
              <p>I'm a Computer Science and Engineering student at SASTRA Deemed University. I enjoy moving between layers of a problem: understanding the data, designing the backend, building the interface and figuring out how the system behaves in the real world.</p>
              <p>My work and experiments span full-stack development, applied AI, document processing, industrial IoT and robotics. I value useful outcomes, clear engineering and the curiosity to keep learning.</p>
              <div className="education-line"><span>EDUCATION</span><div><strong>B.Tech · Computer Science & Engineering</strong><small>SASTRA Deemed University · Expected 2027</small></div></div>
            </div>
          </div>
        </section>

        <section className="experience-section section-pad" id="experience">
          <div className="section-wrap">
            <div className="section-kicker reveal"><span>02 / EXPERIENCE</span><span className="kicker-line" /></div>
            <div className="section-heading-row"><h2 className="display-heading reveal">Learning through<br /><em>doing.</em></h2><p className="section-aside reveal">A few experiences that have taken my learning beyond the classroom.</p></div>
            <div className="experience-list">
              {experience.map((item, i) => <article className="experience-item reveal" key={item.role + item.place}>
                <span className="item-number">0{i + 1}</span><div className="experience-main"><div className="experience-title-row"><div><h3>{item.role}</h3><p>{item.place}</p></div><span className="period">{item.period}</span></div><p className="experience-description">{item.body}</p><div className="tag-list">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section-wrap work-section section-pad" id="work">
          <div className="section-kicker reveal"><span>03 / SELECTED WORK</span><span className="kicker-line" /></div>
          <div className="section-heading-row"><h2 className="display-heading reveal">Ideas made<br /><em>tangible.</em></h2><p className="section-aside reveal">A selection of projects, experiments and systems I've worked on. Each one taught me something different.</p></div>
          <div className="project-list">
            {projects.map((project, i) => <article className={`project-card reveal ${project.featured ? "project-featured" : ""}`} key={project.name}>
              <div className={`project-visual visual-${i + 1}`}>
                {project.image ? <img src={project.image} alt={project.imageAlt} loading="lazy" width="900" height="600" /> : <div className="visual-art"><span className="visual-index">{project.n} / EXPERIMENT</span><strong>{project.visual}</strong><div className="visual-rings" /><span className="visual-caption">DESIGN · ENGINEERING · ITERATION</span></div>}
              </div>
              <div className="project-info"><div className="project-meta"><span>{project.n} — {project.type}</span>{project.featured && <span className="featured-label">FEATURED PROJECT</span>}</div><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.live && <a href={project.live} target="_blank" rel="noreferrer">View live <Arrow /></a>}{project.code && <a href={project.code} target="_blank" rel="noreferrer">Source code <Arrow /></a>}</div></div>
            </article>)}
          </div>
          <div className="github-note reveal"><span>MORE EXPERIMENTS, MORE CODE.</span><a href="https://github.com/Priyaranjan-R" target="_blank" rel="noreferrer">Explore GitHub <Arrow /></a></div>
        </section>

        <section className="toolkit-section section-pad" id="toolkit">
          <div className="section-wrap">
            <div className="section-kicker reveal"><span>04 / TOOLKIT</span><span className="kicker-line" /></div>
            <div className="section-heading-row"><h2 className="display-heading reveal">Tools are only<br /><em>the beginning.</em></h2><p className="section-aside reveal">Technologies I've used across coursework, internships and personal projects. Always learning, always refining.</p></div>
            <div className="skills-grid">{skillGroups.map(([title, ...items], i) => <article className="skill-card reveal" key={title}><span>0{i + 1}</span><h3>{title}</h3><div className="tag-list">{items.map(item => <b key={item}>{item}</b>)}</div></article>)}</div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="section-wrap contact-wrap">
            <div className="section-kicker reveal"><span>05 / CONTACT</span><span className="kicker-line" /></div>
            <div className="contact-content reveal"><p className="eyebrow">HAVE AN IDEA? A QUESTION? A CHALLENGE?</p><h2>Let's make<br /><em>something matter.</em></h2><p className="contact-description">I'm open to conversations about software engineering, AI/ML, graduate research and interesting collaborations.</p><div className="contact-actions"><a className="button button-primary" href="https://mail.google.com/mail/?view=cm&fs=1&to=rpriyaranjan63%40gmail.com" target="_blank" rel="noreferrer">Email me <Arrow /></a><a className="social-link" href="https://github.com/Priyaranjan-R" target="_blank" rel="noreferrer">GitHub <Arrow /></a><a className="social-link" href="https://linkedin.com/in/priyaranjan-r-31885127a" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a></div></div>
            <footer className="site-footer"><a className="brand" href="#top">PR<span>.</span></a><span>Designed with intent. Built with curiosity.</span><a href="#top">BACK TO TOP ↑</a></footer>
          </div>
        </section>
      </main>
    </div>
  );
}
