import React, { useEffect, useState } from "react";

const projects = [
  { n: "01", name: "NextRec", type: "PRODUCT / FULL-STACK", description: "A discovery platform for anime, films, series and games, built around a typed API, relational data modelling and recommendation workflows.", stack: ["TypeScript", "Node.js", "PostgreSQL", "Prisma"], image: "/nextrec-preview.jpg", live: "https://nextrec.netlify.app/", code: "https://github.com/Priyaranjan-R/NextRec", featured: true },
  { n: "02", name: "NavX", type: "INTERACTIVE SYSTEMS", description: "A browser-based pathfinding visualizer that makes graph-search behaviour and route discovery tangible.", stack: ["React", "JavaScript", "Algorithms"], live: "https://navx-public.vercel.app/", code: "https://github.com/Priyaranjan-R/NavX" },
  { n: "03", name: "Early-Onset AMD Prediction", type: "MACHINE LEARNING / ACADEMIC", description: "An undergraduate project exploring machine-learning approaches to classifying early-onset age-related macular degeneration from systemic health biomarkers. Exploratory work, not clinically validated.", stack: ["Python", "Scikit-learn", "Random Forest", "XGBoost"] }
];

const experience = [
  { role: "AI Developer Intern", place: "Document processing · Vibexio", period: "Internship", body: "Contributed to AI-assisted invoice and loan document-processing workflows. Implementation details are kept private under an NDA." },
  { role: "AI/ML Developer Intern", place: "Ecosoft Zolutions", period: "Internship", body: "Worked on applied OCR and document-understanding workflows." },
  { role: "IoT Summer Intern", place: "Innospace Automation Services", period: "17 June – 11 July 2025", body: "Explored IoT technologies and industrial motor-current analysis involving sensor data, MQTT and signal processing." },
  { role: "Robotics Club Lead", place: "SASTRA Deemed University", period: "Student leadership", body: "Lead and support student robotics activities, collaborative technical work and hands-on learning." }
];

const skills = [
  ["01", "CODE", "Python", "C / C++", "Java", "JavaScript", "TypeScript", "SQL"],
  ["02", "BUILD", "React", "Node.js", "Express", "FastAPI", "REST APIs", "Tailwind CSS"],
  ["03", "INTELLIGENCE", "Pandas", "NumPy", "Scikit-learn", "PaddleOCR", "OpenCV", "Transformers"],
  ["04", "SYSTEMS", "PostgreSQL", "MySQL", "MongoDB", "Prisma", "Linux", "ROS 2", "MQTT"]
];

const interests = ["FOOTBALL", "GAMING", "ANIME & MANGA", "ROBOTICS", "BUILDING SIDE PROJECTS"];

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const closeMenu = () => setMenuOpen(false);

  return <div className="site-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="topbar">
      <a className="wordmark" href="#home" aria-label="Priyaranjan home">PR<span>.</span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">{menuOpen ? "CLOSE −" : "MENU +"}</button>
      <nav className={menuOpen ? "navigation open" : "navigation"} aria-label="Main navigation">
        {[["01", "HOME", "#home"], ["02", "WORK", "#work"], ["03", "ABOUT", "#about"], ["04", "EXPERIENCE", "#experience"]].map(([num, label, href]) => <a key={href} href={href} onClick={closeMenu}><small>{num}</small>{label}</a>)}
      </nav>
      <a className="top-contact" href="https://mail.google.com/mail/?view=cm&fs=1&to=rpriyaranjan63%40gmail.com" target="_blank" rel="noreferrer">GET IN TOUCH <Arrow /></a>
    </header>

    <main id="main">
      <section className="hero" id="home">
        <div className="hero-noise" />
        <div className="hero-copy">
          <p className="micro-label">[ PRIYARANJAN R ]</p>
          <h1>I BUILD<br />THINGS THAT<br /><em>MOVE IDEAS.</em></h1>
          <p className="hero-role">ENGINEER <i>/</i> EXPERIMENTER <i>/</i> BUILDER</p>
          <p className="hero-intro">A computer science engineer who builds products, experiments with technology, and turns ideas into working systems.</p>
          <div className="hero-actions"><a className="button button-blue" href="#work">EXPLORE WORK <Arrow /></a><a className="button button-outline" href="#about">ABOUT ME</a></div>
        </div>
        <div className="hero-object" aria-hidden="true">
          <div className="object-halo" /><div className="metal-orb"><span /><i /><b /></div>
          <div className="object-cross cross-a">+</div><div className="object-cross cross-b">+</div>
          <p className="object-caption">FIG. 001 — IDEAS IN MOTION<br /><span>DESIGN / ENGINEERING / ITERATION</span></p>
        </div>
        <div className="hero-side-note"><span>[ CSE ]</span>PRODUCTS<br />AI / ML<br />ROBOTICS<br />WEB SYSTEMS</div>
        <div className="hero-footer"><span>⌖ CHENNAI, INDIA<br />B.TECH CSE — SASTRA</span><a href="#about" className="scroll-cue"><span className="scroll-mouse" />SCROLL</a><span className="hero-stats">PROJECTS <b>03+</b><i>/</i> INTERNSHIPS <b>03</b><i>/</i> YEARS <b>2024—27</b></span></div>
      </section>

      <section className="about section-pad" id="about">
        <div className="section-index reveal">01 / THE PERSON <span /></div>
        <div className="about-grid"><h2 className="section-title reveal">THE ENGINEER<br /><em>BEHIND IT.</em></h2><div className="about-copy reveal"><p className="big-copy">Curiosity is usually where the interesting work begins.</p><p>I'm Priyaranjan, a Computer Science and Engineering student at SASTRA Deemed University. I enjoy moving between layers of a problem: understanding the data, designing the backend, building the interface and figuring out how a system behaves in the real world.</p><p>My work and experiments span full-stack development, applied AI, document processing, industrial IoT and robotics. I value useful outcomes, clear engineering and the curiosity to keep learning.</p><div className="education"><small>EDUCATION</small><strong>B.Tech — Computer Science & Engineering</strong><span>SASTRA Deemed University · Expected 2027</span></div></div></div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-index reveal">02 / SELECTED WORK <span /></div>
        <div className="section-heading"><h2 className="section-title reveal">THOUGHTS INTO<br /><em>THINGS.</em></h2><p className="section-aside reveal">A few projects and experiments. Different problems, different tools, one consistent goal: make something work.</p></div>
        <div className="project-grid">{projects.map((project, i) => <article className={project.featured ? "project project-featured reveal" : "project reveal"} key={project.name}>
          <div className={"project-image project-image-" + i}>{project.image ? <img src={project.image} alt="NextRec recommendation platform preview" loading="lazy" /> : <div className="project-placeholder"><span>{project.n} / STUDY</span><strong>{project.name === "NavX" ? "PATH<br/>FINDING" : "MACHINE<br/>LEARNING"}</strong><i /></div>}</div>
          <div className="project-details"><div className="project-kicker"><span>{project.n} — {project.type}</span>{project.featured && <b>FEATURED</b>}</div><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.live && <a href={project.live} target="_blank" rel="noreferrer">LIVE PROJECT <Arrow /></a>}{project.code && <a href={project.code} target="_blank" rel="noreferrer">SOURCE CODE <Arrow /></a>}</div></div>
        </article>)}</div>
        <div className="github-row reveal"><span>THE EXPERIMENTS CONTINUE.</span><a href="https://github.com/Priyaranjan-R" target="_blank" rel="noreferrer">MORE ON GITHUB <Arrow /></a></div>
      </section>

      <section className="experience section-pad" id="experience">
        <div className="section-index reveal">03 / BUILDING IN THE REAL WORLD <span /></div>
        <div className="section-heading"><h2 className="section-title reveal">LEARN BY<br /><em>BUILDING.</em></h2><p className="section-aside reveal">Experiences that have taken my learning beyond the classroom.</p></div>
        <div className="timeline">{experience.map((item, i) => <article className="timeline-item reveal" key={item.role + item.place}><span className="timeline-num">0{i + 1}</span><div><h3>{item.role}</h3><p className="timeline-place">{item.place}</p><p className="timeline-description">{item.body}</p></div><span className="timeline-period">{item.period}</span></article>)}</div>
      </section>

      <section className="toolkit section-pad" id="toolkit">
        <div className="section-index reveal">04 / TECHNICAL TOOLKIT <span /></div>
        <div className="section-heading"><h2 className="section-title reveal">TOOLS I<br /><em>THINK WITH.</em></h2><p className="section-aside reveal">A practical toolkit used to build, ship and experiment across web, AI and robotics.</p></div>
        <div className="skills-grid">{skills.map(([num, title, ...items]) => <article className="skill-panel reveal" key={title}><small>{num} / {title}</small><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="beyond section-pad">
        <div className="section-index reveal">05 / BEYOND CODE <span /></div>
        <div className="beyond-layout"><h2 className="section-title reveal">IDEAS, INTERESTS<br /><em>AND EVERYTHING.</em></h2><div className="interest-list reveal">{interests.map((interest, i) => <div key={interest}><span>0{i + 1}</span>{interest}<b>↗</b></div>)}</div></div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="section-index reveal">06 / OPEN CHANNEL <span /></div>
        <div className="contact-layout reveal"><div><p className="micro-label">HAVE SOMETHING INTERESTING IN MIND?</p><h2>LET'S BUILD<br /><em>SOMETHING<br />TOGETHER.</em></h2></div><div className="contact-copy"><p>Have an idea, opportunity or just want to talk tech, AI, anime or robotics? My inbox is open.</p><a className="button button-blue" href="https://mail.google.com/mail/?view=cm&fs=1&to=rpriyaranjan63%40gmail.com" target="_blank" rel="noreferrer">EMAIL ME <Arrow /></a><div className="socials"><a href="https://github.com/Priyaranjan-R" target="_blank" rel="noreferrer">GITHUB <Arrow /></a><a href="https://linkedin.com/in/priyaranjan-r-31885127a" target="_blank" rel="noreferrer">LINKEDIN <Arrow /></a></div></div></div>
        <footer className="footer"><a className="wordmark" href="#home">PR<span>.</span></a><span>DESIGNED WITH INTENT. BUILT WITH CURIOSITY.</span><a href="#home">BACK TO TOP ↑</a></footer>
      </section>
    </main>
  </div>;
}
