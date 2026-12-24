import React from "react";
import { motion } from "framer-motion";

const experiences = [
  { role: "AI Engineering Contributor", company: "Kubyn B2B", description: "Contributed to AI-powered document-processing workflows for invoice and loan documents. Work included modular Python services, income-verification logic and automated tests.", tags: ["Python", "Document AI", "Testing"] },
  { role: "AI/ML Developer Intern", company: "Ecosoft Zolutions", description: "Evaluated OCR solutions and document-processing workflows, including PaddleOCR and Nanonets, for applied AI use cases.", tags: ["Python", "PaddleOCR", "Nanonets"] },
  { role: "Engineering Contributor", company: "Innospace Automation", description: "Worked on industrial motor-current monitoring and analysis, including real-time dashboards and signal-processing workflows using MQTT and FFT.", tags: ["Python", "MQTT", "FFT", "Monitoring"] },
  { role: "Robotics Club Lead", company: "SASTRA Deemed University", description: "Lead and support student robotics activities, collaborative technical work and hands-on learning within the club.", tags: ["Robotics", "Leadership", "C++"] },
];

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
      <p className="mb-3 text-sm uppercase tracking-[0.25em] text-cyan-300">Experience & leadership</p>
      <h2 className="mb-12 text-3xl font-bold text-white sm:text-4xl">Where I’ve worked and contributed</h2>
      <div className="space-y-5">
        {experiences.map((item, i) => <motion.article key={item.company} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="rounded-2xl border border-zinc-800 bg-white/[0.03] p-6">
          <div><h3 className="text-lg font-semibold text-white">{item.role}</h3><p className="mt-1 text-cyan-300">{item.company}</p></div>
          <p className="mt-4 max-w-4xl text-sm leading-7 text-zinc-400">{item.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">{item.tags.map(tag => <span key={tag} className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-300">{tag}</span>)}</div>
        </motion.article>)}
      </div>
    </section>
  );
}
