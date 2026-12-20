import { useState } from "react";
import { FaBriefcase, FaCode, FaTrophy } from "react-icons/fa";
import profile from "@/data/profile";
import SectionTitle from "@/component/ui/SectionTitle";
import RevealCard from "@/component/ui/RevealCard";
import GlowCard from "@/component/ui/GlowCard";
import { getProfileImage } from "@/utils/assets";

const cardIcons = {
  experience: FaBriefcase,
  skills: FaCode,
  awards: FaTrophy,
};

function AboutPhoto() {
  const [failed, setFailed] = useState(false);
  const src = getProfileImage(profile.photo);

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div
        aria-hidden="true"
        className="absolute -inset-2 rounded-3xl bg-neon-gradient opacity-60 blur-xl"
      />
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/15 bg-panel">
        {src && !failed ? (
          <img
            src={src}
            alt={`Portrait of ${profile.name}`}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label="Profile photo placeholder"
            className="grid h-full w-full place-items-center bg-neon-gradient text-6xl font-bold text-white/90"
          >
            {profile.name.charAt(0)}
          </div>
        )}
      </div>
      <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-magenta/60 bg-ink px-4 py-1.5 font-mono text-xs text-magenta shadow-neon-magenta">
        {profile.role}
      </span>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section scroll-mt-16">
      <SectionTitle {...profile.sections.about} />

      <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <RevealCard direction="left">
          <AboutPhoto />
        </RevealCard>

        <div>
          <RevealCard direction="right" delay={0.1}>
            <p className="text-lg leading-relaxed text-snow/90">{profile.bio}</p>
          </RevealCard>

          <RevealCard direction="bottom" delay={0.2}>
            <dl className="mt-6 grid gap-3 sm:grid-cols-3">
              {profile.aboutHighlights.map((h) => (
                <div key={h.label} className="glass rounded-xl p-4">
                  <dt className="text-xs uppercase tracking-wider text-muted">{h.label}</dt>
                  <dd className="mt-1 font-medium">{h.value}</dd>
                </div>
              ))}
            </dl>
          </RevealCard>
        </div>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {profile.aboutCards.map((card, i) => {
          const Icon = cardIcons[card.id] ?? FaCode;
          const directions = ["left", "bottom", "right"];
          return (
            <RevealCard
              key={card.id}
              direction={directions[i % directions.length]}
              delay={i * 0.1}
              className="h-full"
            >
              <GlowCard className="h-full p-6">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-violet/15 text-xl text-magenta">
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{card.title}</h3>
                <p className="mt-2 text-sm text-muted">{card.text}</p>
              </GlowCard>
            </RevealCard>
          );
        })}
      </div>
    </section>
  );
}