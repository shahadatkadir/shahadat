import { motion, useReducedMotion } from "framer-motion";
import RevealCard from "./RevealCard";
import GlowCard from "./GlowCard";

const directions = ["left", "bottom", "right", "top"];

export default function SkillCard({ skill, index = 0 }) {
  const { name, level, icon: Icon, badge } = skill;
  const reduce = useReducedMotion();

  return (
    <RevealCard
      direction={directions[index % directions.length]}
      delay={index * 0.08}
      className="h-full"
    >
      <GlowCard className="h-full p-5">
        <div className="flex items-center gap-3">
          {Icon && (
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet/15 text-2xl text-magenta">
              <Icon aria-hidden="true" />
            </span>
          )}
          <h3 className="flex-1 font-semibold">{name}</h3>
          {badge && (
            <span className="rounded-full border border-magenta/60 bg-magenta/10 px-2.5 py-0.5 text-xs font-semibold text-magenta shadow-neon-magenta">
              {badge}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between font-mono text-xs text-muted">
          <span>Proficiency</span>
          <span>{level}%</span>
        </div>
        <div
          role="progressbar"
          aria-label={`${name} proficiency`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={level}
          className="mt-2 h-2 overflow-hidden rounded-full bg-white/10"
        >
          <motion.div
            className="h-full w-full origin-left bg-neon-gradient"
            initial={{ scaleX: reduce ? level / 100 : 0 }}
            whileInView={{ scaleX: level / 100 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.2 + index * 0.08, ease: "easeOut" }}
          />
        </div>
      </GlowCard>
    </RevealCard>
  );
}