import { motion, useReducedMotion } from "framer-motion";

const offsets = {
  left: { x: -90, y: 0, rotate: -5 },
  right: { x: 90, y: 0, rotate: 5 },
  top: { x: 0, y: -70, rotate: 3 },
  bottom: { x: 0, y: 70, rotate: -3 },
};

export default function RevealCard({
  direction = "bottom",
  delay = 0,
  className = "",
  children,
}) {
  const reduce = useReducedMotion();
  const o = offsets[direction] ?? offsets.bottom;

  return (
    <motion.div
      className={className}
      initial={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, x: o.x, y: o.y, rotate: o.rotate, scale: 0.92 }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}