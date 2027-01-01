import React, { useEffect, useRef } from "react";

const GLYPHS = "0101011001アイウエオカキクケコサシスセソタチツテト01";

export default function MatrixRain({ active = true, className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let fontSize = 13;
    let colWidth = 22;
    let nearDrops = [];
    let nearSpeeds = [];
    let farDrops = [];
    let farSpeeds = [];
    let motes = [];
    let frameId = 0;
    let lastTime = 0;
    let destroyed = false;

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      const mobile = width < 768;
      fontSize = mobile ? 11 : 13;
      colWidth = mobile ? 18 : 24;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nearCols = Math.ceil(width / colWidth);
      nearDrops = Array.from({ length: nearCols }, () => Math.random() * -(height / fontSize) * 1.15);
      nearSpeeds = Array.from({ length: nearCols }, () => 0.36 + Math.random() * 0.46);

      const farCols = Math.ceil(width / (colWidth * 1.4));
      farDrops = Array.from({ length: farCols }, () => Math.random() * -(height / 10) * 1.2);
      farSpeeds = Array.from({ length: farCols }, () => 0.22 + Math.random() * 0.25);

      const moteCount = mobile ? 16 : 34;
      motes = Array.from({ length: moteCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.7 + Math.random() * 1.4,
        vy: -0.18 - Math.random() * 0.28,
        vx: (Math.random() - 0.5) * 0.16,
        alpha: 0.14 + Math.random() * 0.26,
      }));

      ctx.fillStyle = "#030704";
      ctx.fillRect(0, 0, width, height);

      if (reducedMotion) {
        drawStaticField();
      } else {
        for (let i = 0; i < 40; i++) {
          stepFrame(1);
        }
      }
    };

    const drawStaticField = () => {
      ctx.fillStyle = "#030704";
      ctx.fillRect(0, 0, width, height);
      ctx.font = `400 ${fontSize}px "DM Mono", ui-monospace, monospace`;
      const rows = Math.ceil(height / (fontSize * 1.5));
      const columns = Math.ceil(width / colWidth);
      for (let c = 0; c < columns; c++) {
        const nx = (c * colWidth) / Math.max(width, 1);
        const edgeBoost = Math.pow(Math.abs(nx - 0.5) * 2, 1.15);
        const alphaBase = 0.05 + edgeBoost * 0.18;
        for (let r = 0; r < rows; r++) {
          if (Math.random() > 0.52) continue;
          const char = (c + r) % 3 === 0 ? "1" : "0";
          ctx.fillStyle = `rgba(163, 255, 95, ${(alphaBase * (0.45 + Math.random() * 0.55)).toFixed(3)})`;
          ctx.fillText(char, c * colWidth, r * fontSize * 1.5);
        }
      }
    };

    const stepFrame = (dtFactor) => {
      ctx.fillStyle = "rgba(3, 7, 4, 0.088)";
      ctx.fillRect(0, 0, width, height);

      // Far depth plane: tiny dim binary streams for 3D parallax atmosphere
      const farSize = Math.max(9, fontSize - 3);
      const farStep = colWidth * 1.4;
      ctx.font = `400 ${farSize}px "DM Mono", ui-monospace, monospace`;
      for (let i = 0; i < farDrops.length; i++) {
        const x = i * farStep + 10;
        const y = farDrops[i] * farSize;
        if (y > -farSize && y < height + farSize) {
          const char = Math.random() > 0.5 ? "1" : "0";
          ctx.fillStyle = "rgba(163, 255, 95, 0.13)";
          ctx.fillText(char, x, y);
        }
        if (y > height && Math.random() > 0.975) {
          farDrops[i] = Math.random() * -18;
          farSpeeds[i] = 0.22 + Math.random() * 0.25;
        } else {
          farDrops[i] += farSpeeds[i] * dtFactor;
        }
      }

      // Near depth plane: crisp binary & katakana streams weighted along the flanks
      ctx.font = `400 ${fontSize}px "DM Mono", ui-monospace, monospace`;
      for (let i = 0; i < nearDrops.length; i++) {
        const x = i * colWidth;
        const y = nearDrops[i] * fontSize;
        const nx = x / Math.max(width, 1);
        const edgeWeight = 0.40 + Math.pow(Math.abs(nx - 0.5) * 2, 1.05) * 0.60;

        const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const isHead = Math.random() > 0.942;

        if (y > -fontSize && y < height + fontSize) {
          ctx.fillStyle = isHead
            ? `rgba(189, 255, 141, ${(0.94 * edgeWeight).toFixed(3)})`
            : `rgba(163, 255, 95, ${(0.46 * edgeWeight).toFixed(3)})`;
          ctx.fillText(char, x, y);
        }

        if (y > height && Math.random() > 0.974) {
          nearDrops[i] = Math.random() * -14;
          nearSpeeds[i] = 0.34 + Math.random() * 0.5;
        } else {
          nearDrops[i] += nearSpeeds[i] * dtFactor;
        }
      }

      // Subtle drifting bokeh dots (very gentle motion so they stay crisp, never streaked)
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx * dtFactor * 0.3;
        m.y += m.vy * dtFactor * 0.3;
        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 0.85, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(189, 255, 141, ${(m.alpha * 0.45).toFixed(3)})`;
        ctx.fill();
      }
    };

    const tick = (now) => {
      if (destroyed || !active) {
        frameId = 0;
        return;
      }
      if (document.hidden) {
        lastTime = now;
        frameId = requestAnimationFrame(tick);
        return;
      }
      if (!lastTime) lastTime = now;
      const elapsed = now - lastTime;
      if (elapsed >= 32) {
        stepFrame(Math.min(elapsed / 34, 2.2));
        lastTime = now;
      }
      frameId = requestAnimationFrame(tick);
    };

    setup();
    if (!reducedMotion && active) {
      frameId = requestAnimationFrame(tick);
    }

    const onVisibility = () => {
      if (!document.hidden && active && !reducedMotion && !frameId) {
        lastTime = 0;
        frameId = requestAnimationFrame(tick);
      }
    };
    window.addEventListener("resize", setup, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      destroyed = true;
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener("resize", setup);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [active]);

  return <canvas ref={canvasRef} className={`matrix-canvas ${className}`} aria-hidden="true" />;
}
