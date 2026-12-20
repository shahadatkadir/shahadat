import { motion } from "framer-motion";

export default function SkillTabs({ categories, active, onChange }) {
  const handleKeyDown = (e, i) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const step = e.key === "ArrowRight" ? 1 : -1;
    const next = (i + step + categories.length) % categories.length;
    onChange(categories[next].id);
    document.getElementById(`skill-tab-${categories[next].id}`)?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Skill categories"
      className="flex flex-wrap justify-center gap-2"
    >
      {categories.map((cat, i) => {
        const selected = active === cat.id;
        return (
          <button
            key={cat.id}
            id={`skill-tab-${cat.id}`}
            role="tab"
            type="button"
            aria-selected={selected}
            aria-controls="skill-panel"
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(cat.id)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            className={`relative rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${
              selected
                ? "border-transparent text-white"
                : "border-white/15 text-muted hover:border-magenta/60 hover:text-snow"
            }`}
          >
            {selected && (
              <motion.span
                layoutId="skill-tab-pill"
                className="absolute inset-0 rounded-full bg-neon-gradient shadow-neon-violet"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}