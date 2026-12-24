import React from "react";
import { motion } from "framer-motion";

const groups = [
  { title: "Programming", items: ["Python", "C", "C++", "Java", "JavaScript", "TypeScript", "SQL"] },
  { title: "Web & backend", items: ["React", "Node.js", "Express", "FastAPI", "REST APIs", "Tailwind CSS"] },
  { title: "AI & data", items: ["Pandas", "NumPy", "Scikit-learn", "PaddleOCR", "Transformers", "OpenCV"] },
  { title: "Databases & systems", items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Linux", "Git", "MQTT"] },
];

export default function Skills() {
  return (
    <section id="skills" className="section-shell skills-section">
      <div className="section-heading"><p className="eyebrow">Technical toolkit / 04</p><h2>Tools for <em>thinking & making.</em></h2><p className="section-intro">A practical toolkit gathered through coursework, internships and personal projects.</p></div>
      <div className="skills-grid">
        {groups.map((group, i) => (
          <motion.article key={group.title} className="skill-group" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.07 }}>
            <span className="skill-index">0{i + 1}</span><h3>{group.title}</h3><div className="skill-items">{group.items.map(item => <span key={item}>{item}</span>)}</div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
