export default function NeonTitle({ text, as: Tag = "h2", className = "" }) {
  return (
    <Tag
      className={`font-bold tracking-tight drop-shadow-neon-violet text-4xl sm:text-5xl ${className}`}
    >
      <span className="text-gradient">{text}</span>
      <span aria-hidden="true" className="animate-blink text-magenta">
        _
      </span>
    </Tag>
  );
}