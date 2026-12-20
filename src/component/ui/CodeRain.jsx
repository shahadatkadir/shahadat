import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const CHARS = "01{}<>/;=+*$#[]()".split("");
const COLORS = ["139,44,255", "45,107,255", "255,43,214"];

export default function CodeRain({ className = "" }) {
  const canvasRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const fontSize = window.innerWidth < 768 ? 18 : 16;
    const step = fontSize * 2; // sparse columns, cheaper to draw
    const frameTime = 1000 / 24;
    let w = 0;
    let h = 0;
    let drops = [];
    let raf = 0;
    let last = 0;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      drops = Array.from({ length: Math.ceil(w / step) }, () => Math.random() * -40);
    };

    const draw = (time) => {
      raf = requestAnimationFrame(draw);
      if (document.hidden || time - last < frameTime) return;
      last = time;

      // Fade old characters while keeping the canvas transparent
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.14)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";

      for (let i = 0; i < drops.length; i++) {
        const y = drops[i] * fontSize;
        if (y > 0) {
          ctx.fillStyle = `rgb(${COLORS[i % COLORS.length]})`;
          ctx.fillText(CHARS[(Math.random() * CHARS.length) | 0], i * step, y);
        }
        if (y > h && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 1;
      }
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-20 ${className}`}
    />
  );
}