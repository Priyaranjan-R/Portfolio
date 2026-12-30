import React, { useEffect, useState } from "react";

const projects = [
  { n:"01", name:"LocLang", type:"MULTILINGUAL AI / NLP", description:"An English-to-Indic translation system built by fine-tuning an IndicTrans2 model with LoRA. Supports Tamil, Hindi, Telugu, Malayalam and Kannada, with a public interactive demo.", stack:["Python","PyTorch","Hugging Face","LoRA"], live:"https://huggingface.co/spaces/romeo7/LocLang-Demo", model:"https://huggingface.co/romeo7/LocLang", featured:true, label:"MODEL + LIVE DEMO" },
  { n:"02", name:"NextRec", type:"FULL-STACK PRODUCT", description:"A platform for discovering and tracking anime, movies, TV shows and games, with JWT authentication, watchlists, reviews and a weighted recommendation engine.", stack:["React","Node.js","PostgreSQL","Prisma"], image:"/nextrec-preview.jpg", live:"https://nextrec.netlify.app/", code:"https://github.com/Priyaranjan-R/NextRec", featured:true },
  { n:"03", name:"NavX", type:"INTERACTIVE SYSTEMS", description:"A browser-based pathfinding simulator that visualizes graph-search algorithms and makes route discovery easier to understand.", stack:["React","JavaScript","Algorithms"] },
  { n:"04", name:"Industrial Motor Monitoring", type:"IOT / REAL-TIME ANALYTICS", description:"A real-time motor monitoring dashboard using MQTT sensor streams, Python visualisation and FFT-based frequency analysis for predictive fault detection.", stack:["Python","MQTT","FFT","Matplotlib"] },
  { n:"05", name:"OCR-based Vehicle Fault Detection", type:"APPLIED AI / DOCUMENT INTELLIGENCE", description:"An OCR-assisted workflow that extracts vehicle diagnostic fault codes from images and turns them into readable diagnostic insights.", stack:["Python","PaddleOCR","LLM APIs"] }
];

const experience = [
  { role:"AI/ML Developer Intern", place:"Ecosoft Zolutions Pvt. Ltd. · Chennai", period:"DEC 2025", body:"Evaluated PaddleOCR and Nanonets OCR workflows, selected a Python-based pipeline for further development, and integrated AI-powered interpretation of vehicle diagnostic fault codes." },
  { role:"Software Development Intern", place:"Celcom Solutions · Chennai", period:"NOV 2025", body:"Worked on Java programming tasks involving algorithmic problem-solving, data structures and logical implementation; reviewed existing code and contributed modular solutions." },
  { role:"Summer Intern", place:"Innospace Automation Services Pvt. Ltd. · Chennai", period:"JUN — JUL 2025", body:"Built real-time industrial motor monitoring dashboards and applied FFT-based and per-cycle frequency analysis to live sensor data streamed over MQTT." },
  { role:"Robotics Club Lead", place:"SASTRA Deemed University", period:"STUDENT LEADERSHIP", body:"Lead student robotics activities, encourage hands-on technical learning and support collaborative engineering projects." }
];

const skills = [
  ["01","LANGUAGES","Python","C++","C","Java","JavaScript","TypeScript"],
  ["02","BACKEND & DATA","Node.js","Express.js","REST APIs","JWT","PostgreSQL","MySQL","MongoDB","Prisma"],
  ["03","AI / ML","PyTorch","Hugging Face","Transformers","LoRA","PaddleOCR","Scikit-learn","XGBoost"],
  ["04","FRONTEND & SYSTEMS","React","HTML","CSS","Git","Docker","Linux","MQTT","FFT Analysis"]
];
const interests=["FOOTBALL","GAMING","ANIME & MANGA","ROBOTICS","BUILDING SIDE PROJECTS"];
const Arrow=()=> <span aria-hidden="true">↗</span>;

function LaptopExperience(){
  const [progress,setProgress]=useState(0);
  useEffect(()=>{
    let frame=0;
    const update=()=>{
      if(frame) cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        const section=document.getElementById("entry");
        if(!section)return;
        const rect=section.getBoundingClientRect();
        const travel=Math.max(1,section.offsetHeight-window.innerHeight);
        setProgress(Math.min(1,Math.max(0,-rect.top/travel)));
      });
    };
    update(); window.addEventListener("scroll",update,{passive:true}); window.addEventListener("resize",update);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",update);window.removeEventListener("resize",update);};
  },[]);
  const p=progress;
  return <section className="entry-scroll" id="entry" style={{"--entry-progress":p}}>
    <div className="entry-sticky">
      <div className="entry-meta"><span>[ PR / PORTFOLIO SYSTEM ]</span><span>SCROLL TO ENTER <b>↓</b></span></div>
      <div className="entry-copy" style={{opacity:1-p*.82,transform:`translateY(${-p*42}px)`}}>
        <p className="micro-label">PRIYARANJAN R · COMPUTER SCIENCE ENGINEER</p>
        <h1>IDEAS<br/>INTO <em>REALITY.</em></h1>
        <p className="entry-sub">A personal workspace for the things I build, break, learn and bring to life.</p>
      </div>
      <div className="laptop-wrap" style={{transform:`translate(-50%, ${p*12}px) perspective(1400px) rotateX(${10-p*10}deg) scale(${.72+p*.36})`}}>
        <div className="laptop-screen">
          <div className="screen-camera"></div>
          <div className="screen-ui">
            <div className="screen-top"><b>PR<span>.</span></b><span>WORK&nbsp;&nbsp;&nbsp; ABOUT&nbsp;&nbsp;&nbsp; CONTACT</span><small>PORTFOLIO / 2026</small></div>
            <div className="screen-main"><small>HELLO, I'M PRIYARANJAN</small><strong>I BUILD<br/>THINGS THAT<br/><i>MOVE IDEAS.</i></strong><span>ENGINEER / EXPERIMENTER / BUILDER</span></div>
            <div className="screen-bottom"><span>FULL-STACK · AI / ML · ROBOTICS</span><span>CHENNAI, INDIA</span></div>
          </div>
        </div>
        <div className="laptop-base"><div className="keyboard"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><div className="trackpad"></div></div>
        <div className="laptop-shadow"></div>
      </div>
      <div className="entry-hint" style={{opacity:1-p}}><span className="scroll-mouse"></span> KEEP SCROLLING</div>
      <div className="entry-progress"><span style={{transform:`scaleX(${p})`}}></span></div>
      <div className="entry-coordinate">13°04' N / 80°17' E<br/>DIGITAL WORKSPACE — 001</div>
    </div>
  </section>;
}

export default function App(){
 const [menuOpen,setMenuOpen]=useState(false);
 useEffect(()=>{
   const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.1});
   document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
   return()=>observer.disconnect();
 },[]);
 const closeMenu=()=>setMenuOpen(false);
 return <div className="site-shell">
  <a className="skip-link" href="#main">Skip to content</a>
  <LaptopExperience/>
  <header className="topbar"><a className="wordmark" href="#home" aria-label="Priyaranjan home">PR<span>.</span></a><button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>{menuOpen?"CLOSE −":"MENU +"}</button><nav className={menuOpen?"navigation open":"navigation"} aria-label="Main navigation">{[["01","HOME","#home"],["02","WORK","#work"],["03","ABOUT","#about"],["04","EXPERIENCE","#experience"]].map(([n,l,h])=><a key={h} href={h} onClick={closeMenu}><small>{n}</small>{l}</a>)}</nav><a className="top-contact" href="https://mail.google.com/mail/?view=cm&fs=1&to=rpriyaranjan63%40gmail.com" target="_blank" rel="noreferrer">GET IN TOUCH <Arrow/></a></header>
  <main id="main">
   <section className="hero" id="home"><div className="hero-copy"><p className="micro-label">[ PRIYARANJAN R ]</p><h2>I BUILD<br/>THINGS THAT<br/><em>MOVE IDEAS.</em></h2><p className="hero-role">ENGINEER <i>/</i> EXPERIMENTER <i>/</i> BUILDER</p><p className="hero-intro">A computer science engineer who builds products, experiments with technology, and turns ideas into working systems.</p><div className="hero-actions"><a className="button button-blue" href="#work">EXPLORE WORK <Arrow/></a><a className="button button-outline" href="#about">ABOUT ME</a></div></div><div className="hero-mark"><span>PR.</span><small>BUILD / EXPERIMENT / REPEAT</small></div><div className="hero-footer"><span>CHENNAI, INDIA<br/>B.TECH CSE — SASTRA</span><a href="#about" className="scroll-cue"><span className="scroll-mouse"/>SCROLL</a><span>AI / ML <b>·</b> WEB SYSTEMS <b>·</b> ROBOTICS</span></div></section>
   <section className="about section-pad" id="about"><div className="section-index reveal">01 / THE PERSON <span/></div><div className="about-grid"><h2 className="section-title reveal">THE ENGINEER<br/><em>BEHIND IT.</em></h2><div className="about-copy reveal"><p className="big-copy">Curiosity is usually where the interesting work begins.</p><p>I'm Priyaranjan, a Computer Science and Engineering student at SASTRA Deemed University. I enjoy moving between layers of a problem: understanding the data, designing the backend, building the interface and figuring out how a system behaves in the real world.</p><p>My work spans full-stack products, multilingual AI, document intelligence, industrial IoT and robotics. I value useful outcomes, clean engineering and the curiosity to keep learning.</p><div className="education"><small>EDUCATION</small><strong>B.Tech — Computer Science & Engineering</strong><span>SASTRA Deemed University · 2023—2027</span></div></div></div></section>
   <section className="work section-pad" id="work"><div className="section-index reveal">02 / SELECTED WORK <span/></div><div className="section-heading"><h2 className="section-title reveal">THOUGHTS INTO<br/><em>THINGS.</em></h2><p className="section-aside reveal">A selection of products and experiments — from multilingual AI to full-stack recommendation systems and real-world analytics.</p></div><div className="project-grid">{projects.map((project,i)=><article className={project.featured?"project project-featured reveal":"project reveal"} key={project.name}><div className={"project-image project-image-"+i}>{project.image?<img src={project.image} alt="NextRec recommendation platform preview" loading="lazy"/>:<div className={"project-art project-art-"+i}><span>{project.n} / {project.type}</span><strong>{project.name}</strong><i></i><small>{project.label||"ENGINEERING / EXPERIMENTATION"}</small></div>}</div><div className="project-details"><div className="project-kicker"><span>{project.n} — {project.type}</span>{project.featured&&<b>FEATURED</b>}</div><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div><div className="project-links">{project.live&&<a href={project.live} target="_blank" rel="noreferrer">LIVE DEMO <Arrow/></a>}{project.model&&<a href={project.model} target="_blank" rel="noreferrer">MODEL <Arrow/></a>}{project.code&&<a href={project.code} target="_blank" rel="noreferrer">SOURCE CODE <Arrow/></a>}</div></div></article>)}</div><div className="github-row reveal"><span>THE EXPERIMENTS CONTINUE.</span><a href="https://github.com/Priyaranjan-R" target="_blank" rel="noreferrer">MORE ON GITHUB <Arrow/></a></div></section>
   <section className="experience section-pad" id="experience"><div className="section-index reveal">03 / BUILDING IN THE REAL WORLD <span/></div><div className="section-heading"><h2 className="section-title reveal">LEARN BY<br/><em>BUILDING.</em></h2><p className="section-aside reveal">Experiences that have taken my learning beyond the classroom.</p></div><div className="timeline">{experience.map((item,i)=><article className="timeline-item reveal" key={item.role+item.place}><span className="timeline-num">0{i+1}</span><div><h3>{item.role}</h3><p className="timeline-place">{item.place}</p><p className="timeline-description">{item.body}</p></div><span className="timeline-period">{item.period}</span></article>)}</div></section>
   <section className="toolkit section-pad" id="toolkit"><div className="section-index reveal">04 / TECHNICAL TOOLKIT <span/></div><div className="section-heading"><h2 className="section-title reveal">TOOLS I<br/><em>THINK WITH.</em></h2><p className="section-aside reveal">A practical toolkit used to build, ship and experiment across web, AI and robotics.</p></div><div className="skills-grid">{skills.map(([num,title,...items])=><article className="skill-panel reveal" key={title}><small>{num} / {title}</small><div className="skill-tags">{items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div></section>
   <section className="beyond section-pad"><div className="section-index reveal">05 / BEYOND CODE <span/></div><div className="beyond-layout"><h2 className="section-title reveal">IDEAS, INTERESTS<br/><em>AND EVERYTHING.</em></h2><div className="interest-list reveal">{interests.map((x,i)=><div key={x}><span>0{i+1}</span>{x}<b>↗</b></div>)}</div></div></section>
   <section className="contact section-pad" id="contact"><div className="section-index reveal">06 / OPEN CHANNEL <span/></div><div className="contact-layout reveal"><div><p className="micro-label">HAVE SOMETHING INTERESTING IN MIND?</p><h2>LET'S BUILD<br/><em>SOMETHING<br/>TOGETHER.</em></h2></div><div className="contact-copy"><p>Have an idea, opportunity or just want to talk tech, AI, anime or robotics? My inbox is open.</p><a className="button button-blue" href="https://mail.google.com/mail/?view=cm&fs=1&to=rpriyaranjan63%40gmail.com" target="_blank" rel="noreferrer">EMAIL ME <Arrow/></a><div className="socials"><a href="https://github.com/Priyaranjan-R" target="_blank" rel="noreferrer">GITHUB <Arrow/></a><a href="https://linkedin.com/in/priyaranjan-r-31885127a" target="_blank" rel="noreferrer">LINKEDIN <Arrow/></a></div></div></div><footer className="footer"><a className="wordmark" href="#home">PR<span>.</span></a><span>DESIGNED WITH INTENT. BUILT WITH CURIOSITY.</span><a href="#home">BACK TO TOP ↑</a></footer></section>
  </main>
 </div>;
}
