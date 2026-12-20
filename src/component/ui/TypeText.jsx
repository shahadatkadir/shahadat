
import { TypeAnimation } from "react-type-animation";
import { useReducedMotion } from "framer-motion";

export default function TypeText({ texts = [], className = "" }) {
  const reduce = useReducedMotion();

  if (reduce || texts.length === 0) {
    return <span className={className}>{texts[0] ?? ""}</span>;
  }

  const sequence = texts.flatMap((t) => [t, 1800]);

  return (
    <TypeAnimation
      sequence={sequence}
      wrapper="span"
      speed={55}
      deletionSpeed={65}
      repeat={Infinity}
      cursor
      className={className}
    />
  );
}