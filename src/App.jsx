import React, { useEffect } from "react";
import Lenis from "lenis";
import LaptopPortal from "./components/portal/LaptopPortal";
import PortfolioDocument from "./components/portal/PortfolioDocument";
import CustomCursor from "./components/portal/CustomCursor";

export default function App() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.15,
    });

    window.__portfolioLenis = lenis;
    let rafId = 0;

    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      if (window.__portfolioLenis === lenis) {
        delete window.__portfolioLenis;
      }
    };
  }, []);

  return (
    <div className="site-root">
      <CustomCursor />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <LaptopPortal>
        <PortfolioDocument />
      </LaptopPortal>
    </div>
  );
}
