import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Layers, X } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__portfolioLenis?.stop?.();

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.__portfolioLenis?.start?.();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            className="modal-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            data-lenis-prevent
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 36 }}
            transition={{ duration: 0.36, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-topbar">
              <div className="modal-topbar-meta">
                <Layers size={14} aria-hidden="true" />
                <span>
                  {project.number} / {project.caseStudy.subtitle}
                </span>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={onClose}
                aria-label="Close architecture view"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-head">
                <span className="modal-type">{project.type.toUpperCase()} · {project.year}</span>
                <h2 id="case-study-title">{project.name}</h2>
                <p>{project.caseStudy.overview}</p>
              </div>

              {/* Interactive System Pipeline */}
              <div className="modal-section">
                <div className="modal-section-label">ARCHITECTURE PIPELINE</div>
                <div className="pipeline-flow">
                  {project.caseStudy.pipeline.map((node, idx) => (
                    <React.Fragment key={node.step}>
                      <motion.div
                        className="pipeline-node"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08 + idx * 0.06, duration: 0.35, ease: EASE }}
                      >
                        <div className="pipeline-node-top">
                          <span>{node.step}</span>
                          <b>{node.layer}</b>
                        </div>
                        <h3>{node.title}</h3>
                        <p>{node.detail}</p>
                      </motion.div>
                      {idx < project.caseStudy.pipeline.length - 1 && (
                        <div className="pipeline-connector" aria-hidden="true">
                          <ArrowDown size={14} />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Engineering Decisions */}
              <div className="modal-section">
                <div className="modal-section-label">KEY ENGINEERING DECISIONS</div>
                <div className="decisions-list">
                  {project.caseStudy.decisions.map((item) => (
                    <div key={item.heading} className="decision-item">
                      <h3>{item.heading}</h3>
                      <p>{item.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack */}
              <div className="modal-section">
                <div className="modal-section-label">TECHNOLOGIES</div>
                <div className="chip-row">
                  {project.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-footer">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className={link.primary ? "btn btn-primary btn-sm" : "btn btn-ghost btn-sm"}
                >
                  {link.label}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
