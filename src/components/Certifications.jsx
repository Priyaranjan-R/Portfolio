import React from "react";
import { motion } from "framer-motion";

const certs = [
  { title: "Cybersecurity for Everyone", provider: "University of Maryland", link: "https://www.coursera.org/account/accomplishments/verify/RJ55GQ7ER3N2?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course" },
  { title: "Cisco’s Technology Networking Ecosystem", provider: "Shaastra, IIT Madras", link: "https://www.linkedin.com/in/priyaranjan-r-31885127a/details/certifications/" },
  { title: "IoT using RaspberryPi", provider: "Technex, IIT (BHU) Varanasi", link: "https://www.linkedin.com/in/priyaranjan-r-31885127a/details/certifications/" },
  { title: "Master Program in Full Stack", provider: "FITA Academy", link: "https://www.linkedin.com/in/priyaranjan-r-31885127a/details/certifications/" },
];

export default function Certifications() {
  return (
    <section id="certifications" className="section-shell certifications-section">
      <div className="section-heading"><p className="eyebrow">Beyond the curriculum / 05</p><h2>Learning, <em>ongoing.</em></h2><p className="section-intro">Courses and credentials that have contributed to my technical foundation.</p></div>
      <div className="certification-list">
        {certs.map((cert, i) => <motion.a key={cert.title} href={cert.link} target="_blank" rel="noreferrer" className="certification-row" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }}>
          <span className="certification-index">0{i + 1}</span><span><strong>{cert.title}</strong><small>{cert.provider}</small></span><span className="certification-arrow">↗</span>
        </motion.a>)}
      </div>
    </section>
  );
}
