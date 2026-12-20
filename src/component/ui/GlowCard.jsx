import { useRef } from "react";

// Glass card with a glow that follows the mouse (updates CSS variables, no re-render).
export default function GlowCard({
  as: Tag = "div",
  className = "",
  children,
  ...rest
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={ref}
      onPointerMove={handleMove}
      className={`glass group relative overflow-hidden rounded-2xl transition-colors duration-300 hover:border-magenta/40 ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--c-magenta) / 0.22), transparent 65%)",
        }}
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </Tag>
  );
}