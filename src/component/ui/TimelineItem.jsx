import { motion, useReducedMotion } from "framer-motion";
import RevealCard from "./RevealCard";
import GlowCard from "./GlowCard";

export default function TimelineItem({ item, index = 0, isLast = false }) {
  const reduce = useReducedMotion();
  const isLeft = index % 2 === 0;

  return (
    <li className="relative pb-10 pl-10 last:pb-0 md:grid md:grid-cols-2 md:gap-14 md:pl-0">
      {!isLast && (
        <motion.span
          aria-hidden="true"
          className="absolute -bottom-6 left-[7px] top-6 w-px origin-top bg-gradient-to-b from-violet via-magenta to-electric md:left-1/2"
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        />
      )}
      <span
        aria-hidden="true"
        className="absolute left-[7px] top-6 z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-magenta bg-ink shadow-neon-magenta md:left-1/2"
      />

      <RevealCard
        direction={isLeft ? "left" : "right"}
        delay={0.1}
        className={isLeft ? "md:col-start-1 md:text-right" : "md:col-start-2"}
      >
        <GlowCard className="p-5">
          <span className="font-mono text-xs text-magenta">{item.period}</span>
          <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
          <p className="text-sm text-snow/80">{item.institute}</p>
          <p className="mt-2 text-sm text-muted">{item.description}</p>
        </GlowCard>
      </RevealCard>
    </li>
  );
}