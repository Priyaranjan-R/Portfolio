import React from "react";
import { motion } from "framer-motion";
import { projects } from "../constants/projects";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="mb-3 text-sm uppercase tracking-[0.25em] text-cyan-300">Selected work</p><h2 className="text-3xl font-bold text-white sm:text-4xl">Projects & engineering</h2></div>
        <a href="https://github.com/Priyaranjan-R" target="_blank" rel="noreferrer" className="text-sm text-cyan-300 hover:text-white">More on GitHub ↗</a>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, i) => (
          <motion.article key={project.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="flex h-full flex-col rounded-2xl border border-zinc-800 bg-[#111116]/90 p-6 transition hover:-translate-y-1 hover:border-cyan-500/50">
            <div className="flex items-start justify-between gap-3"><span className="text-xs uppercase tracking-[0.18em] text-zinc-500">{project.category}</span><span className="text-cyan-300">↗</span></div>
            <h3 className="mt-4 text-xl font-semibold text-white">{project.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-7 text-zinc-400">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">{project.tech.map(tag => <span key={tag} className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-300">{tag}</span>)}</div>
            <div className="mt-6 flex gap-5 text-sm">
              {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="text-cyan-300 hover:text-white">Source ↗</a>}
              {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" className="text-cyan-300 hover:text-white">Live demo ↗</a>}
              {!project.link && !project.demo && <span className="text-zinc-500">Details available on request</span>}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
