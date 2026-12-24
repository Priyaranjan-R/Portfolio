import React from "react";
import Typewriter from "typewriter-effect";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden text-white">
      <img src="/moon.png" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#09090f]/80 to-[#09090f]" />
      <div className="relative z-10 max-w-5xl px-6 pt-24 text-center">
        <p className="mb-5 text-xs sm:text-sm uppercase tracking-[0.35em] text-cyan-300">Computer Science & Engineering · SASTRA</p>
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-white">Priyaranjan Ravi<span className="text-cyan-400">.</span></h1>
        <div className="mt-6 min-h-9 text-xl sm:text-2xl text-zinc-300">
          <Typewriter options={{ strings: ["Building systems that solve real problems.", "Exploring AI, software engineering & intelligent systems.", "Turning ideas into working products."], autoStart: true, loop: true, delay: 38, deleteSpeed: 22 }} />
        </div>
        <p className="mx-auto mt-7 max-w-2xl text-base sm:text-lg leading-8 text-zinc-400">
          I’m a computer science student interested in the engineering behind intelligent, reliable software — from applied machine learning and recommendation systems to real-time monitoring and robotics.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a href="#projects" className="rounded-full bg-cyan-400 px-7 py-3 font-semibold text-black transition hover:bg-cyan-300">Explore my work</a>
          <a href="#contact" className="rounded-full border border-zinc-600 px-7 py-3 font-semibold text-zinc-100 transition hover:border-cyan-300 hover:text-cyan-300">Get in touch</a>
        </div>
        <div className="mt-14 flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm text-zinc-500">
          <span>Applied AI/ML</span><span>Software Engineering</span><span>Real-time Systems</span><span>Robotics</span>
        </div>
      </div>
    </section>
  );
}
