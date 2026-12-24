import React from "react";
import { motion } from "framer-motion";

const groups = [
  { title: "Languages", items: ["Python", "C", "C++", "Java", "JavaScript", "TypeScript", "SQL"] },
  { title: "Web & Backend", items: ["React", "Node.js", "Express", "FastAPI", "REST APIs", "Tailwind CSS"] },
  { title: "Data & AI", items: ["Pandas", "NumPy", "Scikit-learn", "PaddleOCR", "Transformers", "OpenCV"] },
  { title: "Systems & Tools", items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Git & GitHub", "Linux", "MQTT"] },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <p className="mb-3 text-sm uppercase tracking-[0.25em] text-cyan-300">Technical toolkit</p>
      <h2 className="mb-12 text-3xl font-bold text-white sm:text-4xl">Tools I work with</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        {groups.map((group, index) => (
          <motion.div key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }} className="rounded-2xl border border-zinc-800 bg-white/[0.03] p-6">
            <h3 className="mb-4 font-semibold text-cyan-200">{group.title}</h3>
            <div className="flex flex-wrap gap-2">{group.items.map(item => <span key={item} className="rounded-full border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300">{item}</span>)}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
