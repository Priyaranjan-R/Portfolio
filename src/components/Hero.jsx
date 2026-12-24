import React from "react";
import { motion } from "framer-motion";

const words = ["AI & machine learning", "software engineering", "intelligent systems", "robotics"];

export default function Hero() {
  return (
    <section id="hero" className="editorial-hero relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <motion.div
        className="hero-orbit pointer-events-none absolute right-[8%] top-[22%] hidden h-[390px] w-[390px] rounded-full lg:block"
        initial={{ opacity: 0, scale: 0.75, rotate: -25 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.3, ease: "easeOut" }}
        aria-hidden="true"
      >
        <span className="orbit-ring orbit-ring-one" />
        <span className="orbit-ring orbit-ring-two" />
        <span className="orbit-core">PR<span>.</span></span>
        <span className="orbit-node orbit-node-one" />
        <span className="orbit-node orbit-node-two" />
        <span className="orbit-node orbit-node-three" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <motion.p
          className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#59879f]"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        >
          <span className="h-px w-9 bg-[#c46a46]" />
          Computer Science & Engineering · SASTRA
        </motion.p>
        <div className="max-w-4xl">
          <motion.h1
            className="hero-name text-[clamp(3.8rem,10vw,8.8rem)] font-semibold leading-[0.88] tracking-[-0.075em] text-[#171717]"
            initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.11 } } }}
          >
            {["Priyaranjan", "Ravi."].map((line) => (
              <span key={line} className="block overflow-hidden pb-2">
                <motion.span className="block" variants={{ hidden: { y: "110%", opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } } }}>{line}</motion.span>
              </span>
            ))}
          </motion.h1>
          <motion.div className="mt-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.7 }}>
            <div className="max-w-xl">
              <p className="text-xl font-medium leading-relaxed text-[#292725] sm:text-2xl">
                I build at the intersection of <span className="font-semibold text-[#59879f]">software</span>, <span className="font-semibold text-[#c46a46]">intelligence</span> and the physical world.
              </p>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#6c6861] sm:text-base">
                Computer Science student, engineer and curious problem-solver. Interested in how reliable software and intelligent systems move from an idea into the real world.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:pb-1">
              <a href="#projects" className="editorial-button editorial-button-dark">Explore selected work <span>↘</span></a>
              <a href="#contact" className="editorial-button editorial-button-outline">Let’s connect <span>↗</span></a>
            </div>
          </motion.div>
        </div>
        <motion.div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#d8d0c2] pt-5 text-[11px] font-semibold uppercase tracking-[0.19em] text-[#827b70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
          <span>Applied AI / ML</span><span>Software Engineering</span><span>Real-time Systems</span><span>Robotics</span><span className="text-[#c46a46]">Scroll to explore ↓</span>
        </motion.div>
      </div>
    </section>
  );
}
