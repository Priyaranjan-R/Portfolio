import React from "react";
import { motion } from "framer-motion";

const interests = [
  { title: "Applied AI & Machine Learning", desc: "Building and evaluating practical ML pipelines, with an interest in model reliability and real-world data." },
  { title: "Software Engineering", desc: "Designing maintainable applications, developer-facing tools, APIs and systems that are useful beyond a demo." },
  { title: "Intelligent & Real-time Systems", desc: "Connecting software with the physical world through sensor data, signal processing, messaging and robotics." },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 md:grid-cols-[1.05fr_0.95fr] md:items-start">
        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.25em] text-cyan-300">A little context</p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Engineer first. <span className="text-cyan-300">Curious always.</span></h2>
          <p className="mt-7 leading-8 text-zinc-400">
            I’m a B.Tech Computer Science and Engineering student at SASTRA Deemed University. I enjoy understanding how systems work under the hood and translating ideas into usable software. My experience spans backend development, applied AI, document intelligence, recommendation systems, industrial monitoring and robotics.
          </p>
          <p className="mt-5 leading-8 text-zinc-400">
            I’m currently exploring research opportunities where software engineering and intelligent systems meet. I value careful experimentation, clear technical reasoning and building things that can be tested in practice.
          </p>
          <div className="mt-8 rounded-2xl border border-cyan-500/25 bg-cyan-400/[0.05] p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Education</p>
            <h3 className="mt-2 font-semibold text-white">B.Tech in Computer Science and Engineering</h3>
            <p className="mt-1 text-sm text-zinc-400">SASTRA Deemed University · Expected 2027</p>
          </div>
        </div>
        <div className="grid gap-4">
          {interests.map((item, index) => (
            <motion.article key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="rounded-2xl border border-zinc-800 bg-white/[0.03] p-5">
              <h3 className="font-semibold text-cyan-200">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{item.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
