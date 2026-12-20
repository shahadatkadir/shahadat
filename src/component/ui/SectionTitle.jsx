import RevealCard from "./RevealCard";
import NeonTitle from "./NeonTitle";

export default function SectionTitle({ title, subtitle, align = "center" }) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`mb-12 max-w-2xl md:mb-16 ${alignment}`}>
      <RevealCard direction="top">
        <NeonTitle text={title} />
      </RevealCard>
      {subtitle && (
        <RevealCard direction="bottom" delay={0.1}>
          <p className="mt-3 text-muted">{subtitle}</p>
        </RevealCard>
      )}
    </div>
  );
}