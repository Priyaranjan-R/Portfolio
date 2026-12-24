import React from "react";
import { motion } from "framer-motion";

const interests = [
  { number: "01", title: "Software Engineering", desc: "How do we design software that remains understandable, maintainable and dependable as systems grow?" },
  { number: "02", title: "Applied AI & Machine Learning", desc: "Building practical ML and document-intelligence workflows, while staying attentive to data quality and evaluation." },
  { number: "03", title: "Intelligent & Real-time Systems", desc: "Connecting software to the physical world through telemetry, signal processing, messaging and robotics." },
];

export default function About() {
  return (
    <section id="about" className="section-shell about-section">
      <div className="about-intro">
        <p className="eyebrow">A little about me / 01</p>
        <h2>Curiosity is the<br /><em>starting point.</em></h2>
        <p className="about-lead">I’m a Computer Science and Engineering student at SASTRA Deemed University, drawn to the mechanisms behind useful technology.</p>
        <p className="about-body">I enjoy moving between layers of a problem — understanding the data, designing the backend, building the interface and figuring out how the pieces work together. My experience spans software development, applied AI, document processing, industrial IoT and robotics.</p>
        <div className="education-note"><span className="eyebrow">Currently</span><strong>B.Tech · Computer Science & Engineering</strong><span>SASTRA Deemed University · Expected 2027</span></div>
      </div>
      <div className="interest-panel">
        <p className="eyebrow">Questions I’m interested in</p>
        {interests.map((item, i) => (
          <motion.article className="interest-row" key={item.number} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}>
            <span className="interest-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.desc}</p></div><span className="interest-arrow">↗</span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
