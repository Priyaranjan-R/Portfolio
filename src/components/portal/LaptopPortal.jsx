import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import MatrixRain from "./MatrixRain";

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = (e) => setReduced(e.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

export default function LaptopPortal({ children }) {
  const reducedMotion = useReducedMotion();
  const docSlotRef = useRef(null);
  const contentRef = useRef(null);
  const sceneRef = useRef(null);

  const [viewport, setViewport] = useState(() => ({
    width: typeof window === "undefined" ? 1440 : window.innerWidth,
    height: typeof window === "undefined" ? 900 : window.innerHeight,
  }));

  const [progress, setProgress] = useState(0);
  const [entered, setEntered] = useState(false);
  const [docHeight, setDocHeight] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const isMobile = viewport.width < 768;
  const introDistance = reducedMotion
    ? 0
    : Math.round(Math.max(viewport.height * (isMobile ? 1.05 : 1.32), isMobile ? 640 : 880));

  // Keep viewport metrics fresh on resize/orientation change
  useEffect(() => {
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setViewport({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      });
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Measure the single portfolio document height so the flow slot reserves exact space
  // while the portal screen is fixed during the intro (prevents ANY scrollbar/layout jump at handoff).
  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const measure = () => {
      const next = Math.ceil(el.scrollHeight);
      setDocHeight((prev) => (Math.abs(prev - next) > 1 ? next : prev));
    };

    measure();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [viewport.width]);

  // Drive portal camera progress purely from native window.scrollY
  // Zero scroll hijacking, zero scrollTo resets!
  useEffect(() => {
    if (reducedMotion || introDistance === 0) {
      setProgress(1);
      setEntered(true);
      return;
    }

    let raf = 0;
    const sync = () => {
      const y = window.scrollY;
      const p = clamp(y / introDistance, 0, 1);
      setProgress(p);
      setEntered(y >= introDistance - 1);
    };

    const onScroll = () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          sync();
        });
      }
    };

    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", sync);
    };
  }, [introDistance, reducedMotion]);

  // Subtle hardware tilt following cursor on desktop opening view
  useEffect(() => {
    if (reducedMotion || isMobile || entered) {
      setPointer({ x: 0, y: 0 });
      return;
    }

    const onMove = (e) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      setPointer({ x: nx, y: ny });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion, isMobile, entered]);

  const enterPortfolio = useCallback(() => {
    if (introDistance <= 0) return;
    if (window.__portfolioLenis && !reducedMotion) {
      window.__portfolioLenis.scrollTo(introDistance, { duration: 1.15 });
    } else {
      window.scrollTo({
        top: introDistance,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  }, [introDistance, reducedMotion]);

  // Compute exact laptop display geometry for opening & interpolated zoom
  const geometry = useMemo(() => {
    const vw = viewport.width;
    const vh = viewport.height;
    const mobile = vw < 768;

    const viewRatio = vw / Math.max(vh, 1);
    const screenRatio = mobile
      ? clamp(viewRatio * 1.45, 0.72, 1.05)
      : clamp(viewRatio, 1.48, 1.72);

    const maxW = mobile ? Math.min(vw * 0.80, 420) : Math.min(vw * 0.58, 920);
    const maxH = mobile ? Math.min(vh * 0.48, 390) : Math.min(vh * 0.55, 560);

    let startW = maxW;
    let startH = startW / screenRatio;
    if (startH > maxH) {
      startH = maxH;
      startW = startH * screenRatio;
    }

    const centerY = vh * (mobile ? 0.43 : 0.44);
    const startX = (vw - startW) / 2;
    const startY = centerY - startH / 2;

    const bezelSide = mobile ? 9 : Math.max(12, Math.round(startW * 0.017));
    const bezelTop = mobile ? 14 : Math.max(18, Math.round(startW * 0.023));
    const bezelBottom = mobile ? 13 : Math.max(18, Math.round(startW * 0.024));
    const lidRadius = mobile ? 14 : 22;
    const screenRadiusStart = mobile ? 5 : 8;
    const baseHeight = mobile
      ? Math.max(38, Math.round(startW * 0.145))
      : Math.max(76, Math.round(startW * 0.118));

    const camP = clamp(progress / 0.98, 0, 1);
    const eased = easeInOutCubic(camP);

    const curX = startX + (0 - startX) * eased;
    const curY = startY + (0 - startY) * eased;
    const curW = startW + (vw - startW) * eased;
    const curH = startH + (vh - startH) * eased;

    const frameScale = curW / Math.max(startW, 1);
    const contentScale = curW / Math.max(vw, 1);
    const screenRadius = screenRadiusStart * (1 - easeOutQuart(camP));

    const hudOpacity = clamp(1 - progress / 0.24, 0, 1);
    const reflectionOpacity = clamp(1 - progress / 0.44, 0, 1) * 0.92;
    const matrixOpacity = clamp(1 - (progress - 0.12) / 0.68, 0, 1);
    const matrixScale = 1 + eased * 0.25;
    const chassisOpacity = clamp(1 - (progress - 0.62) / 0.30, 0, 1);
    const deckTilt = 68 - eased * 18;

    // Optical glass-breach glow peaking gently right as you pass through the bezel
    const breachRaw = progress < 0.78 ? (progress - 0.56) / 0.22 : (0.98 - progress) / 0.20;
    const breachOpacity = clamp(breachRaw, 0, 1) * 0.28;

    const parallaxMix = clamp(1 - progress / 0.18, 0, 1);
    const tiltX = -pointer.y * 2.4 * parallaxMix;
    const tiltY = pointer.x * 3.0 * parallaxMix;
    const glareShiftX = pointer.x * 16;
    const glareShiftY = pointer.y * 10;
    const depthPct = Math.round(clamp(eased * 100, 0, 100));

    return {
      vw,
      vh,
      mobile,
      startW,
      startH,
      curX,
      curY,
      curW,
      curH,
      frameScale,
      contentScale,
      screenRadius,
      bezelSide: bezelSide * frameScale,
      bezelTop: bezelTop * frameScale,
      bezelBottom: bezelBottom * frameScale,
      lidRadius: lidRadius * frameScale,
      baseHeight: baseHeight * frameScale,
      hudOpacity,
      reflectionOpacity,
      matrixOpacity,
      matrixScale,
      chassisOpacity,
      deckTilt,
      breachOpacity,
      tiltX,
      tiltY,
      glareShiftX,
      glareShiftY,
      depthPct,
    };
  }, [viewport, progress, pointer]);

  // If reduced motion is preferred, skip portal stage entirely
  if (reducedMotion) {
    return <div className="portal-root portal-root-static">{children}</div>;
  }

  return (
    <div className="portal-root" ref={sceneRef}>
      {/* Fixed cinematic intro stage (Matrix + HUD + ambient lighting) — hidden after handoff */}
      {!entered && (
        <div className="portal-backdrop" aria-hidden="false">
          <div
            className="portal-matrix-layer"
            style={{
              opacity: geometry.matrixOpacity,
              transform: `scale(${geometry.matrixScale})`,
            }}
          >
            <MatrixRain active={!entered} />
          </div>

          <div
            className="portal-ambient-glow"
            style={{ opacity: geometry.matrixOpacity }}
            aria-hidden="true"
          />

          {/* Subtle understated HUD text positioned cleanly in the outer viewport margins */}
          <div
            className="portal-hud portal-hud-top"
            style={{ opacity: geometry.hudOpacity }}
          >
            <span className="portal-hud-brand">
              <span className="portal-dot" aria-hidden="true" />
              PR / DIGITAL PORTFOLIO
            </span>
            <button
              type="button"
              className="portal-hud-action"
              onClick={enterPortfolio}
              aria-label="Enter portfolio"
            >
              SCROLL TO ENTER <span aria-hidden="true">↓</span>
            </button>
          </div>

          <div
            className="portal-hud portal-hud-bottom"
            style={{ opacity: geometry.hudOpacity }}
          >
            <span className="portal-hud-status">
              <span className="portal-dot portal-dot-pulse" aria-hidden="true" />
              SYSTEM ONLINE
            </span>
            <span className="portal-hud-coords">
              DEPTH {String(geometry.depthPct).padStart(3, "0")}% · CHENNAI / IN
            </span>
          </div>

          <div className="portal-progress-track" aria-hidden="true">
            <div
              className="portal-progress-fill"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </div>
      )}

      {/* Subtle optical aperture glow as camera breaches through the laptop glass */}
      {!entered && geometry.breachOpacity > 0.005 && (
        <div
          className="portal-breach-flash"
          style={{ opacity: geometry.breachOpacity }}
          aria-hidden="true"
        />
      )}

      {/* Spacer establishes the exact scroll track height for the zoom-through transition */}
      <div
        className="portal-scroll-spacer"
        style={{ height: `${introDistance}px` }}
        aria-hidden="true"
      />

      {/* Flow slot reserves exact document height while the screen is fixed during intro,
          eliminating any scrollHeight jump when handing off to native document flow */}
      <div
        className="portal-flow-slot"
        ref={docSlotRef}
        style={entered ? undefined : { height: docHeight > 0 ? `${docHeight}px` : "100svh" }}
      >
        {/* Single screen wrapper containing the laptop chassis AND the single PortfolioDocument tree */}
        <div
          className={entered ? "portal-screen portal-screen-live" : "portal-screen portal-screen-framed"}
          style={
            entered
              ? undefined
              : {
                  left: `${geometry.curX}px`,
                  top: `${geometry.curY}px`,
                  width: `${geometry.curW}px`,
                  height: `${geometry.curH}px`,
                  borderRadius: `${geometry.screenRadius}px`,
                  transform:
                    !geometry.mobile && (geometry.tiltX !== 0 || geometry.tiltY !== 0)
                      ? `perspective(1800px) rotateX(${geometry.tiltX}deg) rotateY(${geometry.tiltY}deg)`
                      : undefined,
                }
          }
        >
          {/* Realistic metallic laptop chassis attached to the exact screen box */}
          {!entered && (
            <div
              className="laptop-assembly"
              style={{
                opacity: geometry.chassisOpacity,
                top: `${-geometry.bezelTop}px`,
                left: `${-geometry.bezelSide}px`,
                right: `${-geometry.bezelSide}px`,
                bottom: `${-geometry.bezelBottom}px`,
                borderRadius: `${geometry.lidRadius}px ${geometry.lidRadius}px ${Math.max(4, geometry.lidRadius * 0.4)}px ${Math.max(4, geometry.lidRadius * 0.4)}px`,
              }}
              aria-hidden="true"
            >
              {/* Outer chamfered aluminum lid */}
              <div className="laptop-lid-surface" />
              {/* Top bezel webcam & indicator LED */}
              <div
                className="laptop-camera-module"
                style={{
                  top: `${Math.max(3, geometry.bezelTop * 0.32)}px`,
                  transform: `translateX(-50%) scale(${clamp(geometry.frameScale, 0.7, 2.2)})`,
                }}
              >
                <span className="laptop-camera-lens" />
                <span className="laptop-camera-led" />
              </div>

              {/* Hinge cylinder seam */}
              <div
                className="laptop-hinge"
                style={{
                  height: `${Math.max(4, 9 * geometry.frameScale)}px`,
                }}
              />

              {/* Seamless metallic 3D trapezoid keyboard deck + speaker grilles + fused front lip */}
              <div
                className="laptop-deck-wrap"
                style={{
                  height: `${geometry.baseHeight}px`,
                  bottom: `${-geometry.baseHeight + Math.max(1, 2 * geometry.frameScale)}px`,
                }}
              >
                <div
                  className="laptop-deck-surface"
                  style={{ bottom: `${Math.max(4, 9 * geometry.frameScale)}px` }}
                >
                  <div className="laptop-deck-top-row">
                    <div className="laptop-speaker-grille" />
                    <div className="laptop-keyboard-well">
                      <div className="laptop-keys-grid" />
                      <div className="laptop-space-row" />
                    </div>
                    <div className="laptop-speaker-grille" />
                  </div>
                  <div className="laptop-trackpad" />
                </div>
                <div
                  className="laptop-front-lip"
                  style={{
                    height: `${Math.max(5, 11 * geometry.frameScale)}px`,
                  }}
                >
                  <div className="laptop-thumb-notch" />
                </div>
                <div className="laptop-desk-glow" />
                <div className="laptop-desk-shadow" />
              </div>
            </div>
          )}

          {/* Accessible click target over laptop preview at opening */}
          {!entered && progress < 0.08 && (
            <button
              type="button"
              className="laptop-screen-hitarea"
              onClick={enterPortfolio}
              aria-label="Enter Priyaranjan's portfolio"
            />
          )}

          {/* Inner screen clip housing the ONE AND ONLY PortfolioDocument content tree */}
          <div
            className={entered ? "portal-viewport portal-viewport-live" : "portal-viewport portal-viewport-clipped"}
            style={
              entered
                ? undefined
                : { borderRadius: `${geometry.screenRadius}px` }
            }
          >
            <div
              ref={contentRef}
              className={entered ? "portal-document-scale portal-document-scale-live" : "portal-document-scale"}
              style={
                entered
                  ? undefined
                  : {
                      width: `${geometry.vw}px`,
                      transform: `scale(${geometry.contentScale})`,
                    }
              }
            >
              {children}
            </div>

            {/* Subtle cursor-reactive diagonal glass glare overlay fading away as camera enters */}
            {!entered && (
              <div
                className="laptop-glass-glare"
                style={{
                  opacity: geometry.reflectionOpacity,
                  backgroundPosition: `${50 + geometry.glareShiftX}% ${50 + geometry.glareShiftY}%`,
                }}
                aria-hidden="true"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
