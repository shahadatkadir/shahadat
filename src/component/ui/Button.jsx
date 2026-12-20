import { motion } from "framer-motion";

const sizes = {
  md: "px-6 py-3 text-sm sm:text-base",
  sm: "px-4 py-2 text-sm",
};

const variants = {
  primary:
    "bg-neon-gradient text-white shadow-neon-violet hover:shadow-neon-magenta",
  ghost:
    "border border-violet/60 bg-white/[0.03] text-snow hover:border-magenta hover:shadow-neon-magenta",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  icon: Icon,
  className = "",
  children,
  onClick,
  download,
  type = "button",
  ...rest
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-shadow duration-300 ${sizes[size]} ${variants[variant]} ${className}`;
  const motionProps = { whileHover: { scale: 1.04 }, whileTap: { scale: 0.97 } };

  const content = (
    <>
      {Icon && <Icon aria-hidden="true" className="shrink-0" />}
      {children}
    </>
  );

  if (href) {
    const external = /^https?:\/\//.test(href);
    const handleClick = (e) => {
      if (href === "#") e.preventDefault();
      onClick?.(e);
    };
    return (
      <motion.a
        href={href}
        download={download}
        onClick={handleClick}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...motionProps}
        {...rest}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      {...motionProps}
      {...rest}
    >
      {content}
    </motion.button>
  );
}