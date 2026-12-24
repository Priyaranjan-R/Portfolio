import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "AI Developer Intern",
    company: "Vibexio",
    period: "Internship",
    description: "Contributing to AI-assisted document-processing workflows. Further implementation and project details are intentionally kept private under a non-disclosure agreement.",
    tags: ["Python", "AI", "Document Processing"],
  },
  {
    role: "AI/ML Developer Intern",
    company: "Ecosoft Zolutions",
    period: "Internship",
    description: "Worked on applied OCR and document-understanding workflows, including evaluating OCR tools such as PaddleOCR and Nanonets. Also contributed to an OCR-based vehicle fault-detection project during the internship.",
    tags: ["Python", "OCR", "PaddleOCR", "Transformers"],
  },
  {
    role: "IoT Summer Intern",
    company: "Innospace Automation Services Pvt. Ltd.",
    period: "17 June – 11 July 2025",
    description: "Completed an internship focused on Internet of Things technologies. Contributed to industrial motor-current analysis and monitoring work involving sensor data, MQTT communication, signal processing and dashboards. Source code and internal implementation details are not public.",
    tags: ["IoT", "Python", "MQTT", "FFT", "Monitoring"],
  },
  {
    role: "Robotics Club Lead",
    company: "SASTRA Deemed University",
    period: "Student leadership",
    description: "Lead and support student robotics activities, collaborative technical work and hands-on learning within the club.",
    tags: ["Robotics", "Leadership", "C++"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">Experience / 02</p>
        <h2>Learning by <em>building.</em></h2>
        <p className="section-intro">A few places where I’ve applied engineering beyond the classroom.</p>
      </div>
      <div className="experience-list">
        {experiences.map((item, i) => (
          <motion.article
            key={item.company}
            className="experience-row"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="experience-index">0{i + 1}</div>
            <div className="experience-main">
              <div className="experience-titleline">
                <div><h3>{item.role}</h3><p className="experience-company">{item.company}</p></div>
                <span className="experience-period">{item.period}</span>
              </div>
              <p className="experience-description">{item.description}</p>
              <div className="tag-list">{item.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
