import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";

export default function Contact() {
  const links = [
    { label: "GitHub", href: "https://github.com/Priyaranjan-R", icon: <FaGithub /> },
    { label: "LinkedIn", href: "https://linkedin.com/in/priyaranjan-r-31885127a", icon: <FaLinkedin /> },
    { label: "Email", href: "mailto:rpriyaranjan63@gmail.com", icon: <FaEnvelope /> },
  ];
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-24 text-center">
      <p className="mb-3 text-sm uppercase tracking-[0.25em] text-cyan-300">Contact</p>
      <h2 className="text-3xl font-bold text-white sm:text-4xl">Let’s build something meaningful.</h2>
      <p className="mx-auto mt-5 max-w-xl leading-7 text-zinc-400">I’m open to conversations about graduate research, software engineering, AI/ML and collaborative projects.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">{links.map(item => <a key={item.label} href={item.href} target={item.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" className="inline-flex items-center gap-3 rounded-full border border-zinc-700 px-5 py-3 text-sm text-zinc-200 transition hover:border-cyan-300 hover:text-cyan-300">{item.icon}{item.label}</a>)}</div>
      <p className="mt-14 text-xs text-zinc-600">Chennai, India · © {new Date().getFullYear()} Priyaranjan Ravi</p>
    </section>
  );
}
