import React from "react";
import { motion } from "framer-motion";
import { projects } from "../constants/projects";

const tones = ["project-tone-blue", "project-tone-rust", "project-tone-ink", "project-tone-sand"];

export default function Projects() {
  return (
    <section id="projects" className="section-shell projects-section">
      <div className="section-heading projects-heading">
        <p className="eyebrow">Selected work / 03</p>
        <h2>Ideas into <em>systems.</em></h2>
        <p className="section-intro">A selection of things I’ve built, explored and learned from — across software, algorithms and applied machine learning.</p>
      </div>
      <div className="project-case-list">
        {projects.map((project, i) => (
          <motion.article key={project.title} className="project-case" initial={{ opacity: 0, y: 38 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.7, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}>
            <div className={"project-art " + tones[i % tones.length]} aria-label={project.thumbnailAlt || project.title + " preview"}>
              {project.thumbnail ? <img className="project-thumbnail" src={project.thumbnail} alt={project.thumbnailAlt} loading="lazy" /> : <>
                <span className="project-art-index">{project.number || String(i + 1).padStart(2, "0")}</span>
                <span className="project-art-word">{project.title}</span>
                <span className="project-art-orbit project-art-orbit-a" />
                <span className="project-art-orbit project-art-orbit-b" />
                <span className="project-art-caption">{project.category}</span>
              </>}
              {project.thumbnail && <span className="project-preview-label">LIVE PROJECT PREVIEW</span>}
            </div>
            <div className="project-copy">
              <p className="eyebrow">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-description">{project.description}</p>
              <div className="tag-list">{project.tech.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
              <div className="project-links">
                {project.link && <a href={project.link} target="_blank" rel="noreferrer">Repository <span>↗</span></a>}
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live experience <span>↗</span></a>}
                {!project.link && !project.demo && <span className="private-note">Academic project · details available on request</span>}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="projects-footnote"><span>More experiments and code</span><a href="https://github.com/Priyaranjan-R" target="_blank" rel="noreferrer">Explore GitHub ↗</a></div>
    </section>
  );
}
