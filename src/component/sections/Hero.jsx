import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import profile from "@/data/profile";
import TypeText from "@/component/ui/TypeText";
import Button from "@/component/ui/Button";
import RevealCard from "@/component/ui/RevealCard";
import { getProfileImage } from "@/utils/assets";

function Photo() {
  const [failed, setFailed] = useState(false);
  const reduce = useReducedMotion();
  const src = getProfileImage(profile.photo);
  const initials = profile.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div
      data-hero-photo=""
      className="relative mx-auto aspect-square w-64 sm:w-80 lg:w-[26rem]"
    >
      {/* Rotating neon ring */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 animate-spin-slow rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, rgb(var(--c-violet)), rgb(var(--c-magenta)), rgb(var(--c-blue)), rgb(var(--c-violet)))",
          filter: "blur(2px)",
          opacity: 0.9,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -inset-1 rounded-full bg-ink"
      />

      <motion.div
        className="relative h-full w-full overflow-hidden rounded-full border-2 border-white/10 bg-panel shadow-neon-violet"
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        {src && !failed ? (
          <img
            src={src}
            alt={`Portrait of ${profile.name}`}
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label="Profile photo placeholder"
            className="grid h-full w-full place-items-center bg-neon-gradient"
          >
            <span className="text-6xl font-bold text-white/90">{initials}</span>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 pb-16 pt-28 sm:px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-16 inset-y-0 -z-10 bg-[radial-gradient(ellipse_at_25%_50%,rgb(var(--c-bg)/0.85),transparent_62%)]"
      />
      <div className="grid w-full items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: text */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <RevealCard direction="left">
            <p className="font-mono text-sm uppercase tracking-widest text-electric">
              {profile.heroWelcome}
            </p>
          </RevealCard>

          <RevealCard direction="left" delay={0.1}>
            <p className="mt-4 text-xl text-muted">{profile.heroGreeting}</p>
            <h1 className="mt-1 text-4xl font-bold leading-tight text-gradient drop-shadow-neon-violet sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
          </RevealCard>

          <RevealCard direction="left" delay={0.2}>
            <p className="mt-4 min-h-[2rem] text-xl font-semibold sm:text-2xl">
              <TypeText texts={profile.typingRoles} className="text-magenta" />
            </p>
          </RevealCard>

          <RevealCard direction="bottom" delay={0.3}>
            <p className="mx-auto mt-5 max-w-xl text-muted lg:mx-0">
              {profile.heroIntro}
            </p>
          </RevealCard>

          <RevealCard direction="bottom" delay={0.4}>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Button href={profile.heroCtaPrimary.href}>
                {profile.heroCtaPrimary.label}
              </Button>
              <Button href={profile.heroCtaSecondary.href} variant="ghost">
                {profile.heroCtaSecondary.label}
              </Button>
            </div>
          </RevealCard>

          {/* Stats */}
          <RevealCard direction="bottom" delay={0.5}>
            <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {profile.stats.map((s) => (
                <div
                  key={s.label}
                  className="glass rounded-2xl px-3 py-4 text-center"
                >
                  <dd className="text-2xl font-bold text-gradient">
                    {s.value}
                    {s.suffix}
                  </dd>
                  <dt className="mt-1 text-xs text-muted">{s.label}</dt>
                </div>
              ))}
            </dl>
          </RevealCard>
        </div>

        {/* Right: photo */}
        <div className="order-1 lg:order-2">
          <RevealCard direction="right" delay={0.2}>
            <Photo />
          </RevealCard>
        </div>
      </div>
    </section>
  );
}
