import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";
import { motion } from "framer-motion";

const links = [
  { label: "GitHub", href: "https://github.com/Priyaranjan-R", icon: <FaGithub /> },
  { label: "LinkedIn", href: "https://linkedin.com/in/priyaranjan-r-31885127a", icon: <FaLinkedin /> },
  { label: "Email", href: "mailto:rpriyaranjan63@gmail.com", icon: <FaEnvelope /> },
];

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <motion.div className="contact-inner" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
        <p className="eyebrow">The next conversation / 06</p>
        <h2>Have a good<br /><em>question?</em></h2>
        <p>I’m open to conversations about graduate research, software engineering, AI/ML and collaborative projects.</p>
        <div className="contact-links">{links.map(item => <a key={item.label} href={item.href} target={item.href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">{item.icon}{item.label}<span>↗</span></a>)}</div>
      </motion.div>
      <footer className="editorial-footer"><a href="#hero">PR<span>.</span></a><span>Chennai, India · © {new Date().getFullYear()} Priyaranjan Ravi</span><a href="#hero">Back to top ↑</a></footer>
    </section>
  );
}
