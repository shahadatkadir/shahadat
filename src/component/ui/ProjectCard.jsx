import { useState } from "react";
import Tilt from "react-parallax-tilt";
import { useReducedMotion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import GlowCard from "./GlowCard";
import Button from "./Button";
import useMediaQuery from "@/hooks/useMediaQuery";
import { getProjectImage } from "@/utils/assets";

export default function ProjectCard({ project }) {
  const { id, title, description, image, tech = [], fullStack, liveUrl, githubUrl } = project;
  const reduce = useReducedMotion();
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const [failed, setFailed] = useState(false);

  const src = getProjectImage(image);
  const showImage = Boolean(src) && !failed;
  const number = String(id).padStart(2, "0");

  return (
    <Tilt
      tiltEnable={canHover && !reduce}
      tiltMaxAngleX={6}
      tiltMaxAngleY={6}
      scale={1.02}
      transitionSpeed={1800}
      glareEnable={false}
      className="h-full"
    >
      <GlowCard as="article" className="h-full">
        <div className="relative aspect-[16/10] overflow-hidden">
          {showImage ? (
            <img
              src={src}
              alt={`${title} screenshot`}
              loading="lazy"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              role="img"
              aria-label={`${title} placeholder`}
              className="grid h-full w-full place-items-center bg-neon-gradient"
            >
              <span className="font-mono text-6xl font-bold text-white/90 drop-shadow-neon-magenta">
                {number}
              </span>
            </div>
          )}
          {fullStack && (
            <span className="absolute left-3 top-3 rounded-full border border-magenta/60 bg-ink/80 px-3 py-1 text-xs font-semibold text-magenta backdrop-blur">
              Full-Stack
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="mt-2 line-clamp-3 text-sm text-muted">{description}</p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {tech.map((t) => (
              <li
                key={t}
                className="rounded-md bg-violet/15 px-2 py-1 font-mono text-xs text-snow/90"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap gap-3 pt-5">
            <Button href={liveUrl} size="sm" icon={FaExternalLinkAlt}>
              Live Demo
            </Button>
            <Button href={githubUrl} size="sm" variant="ghost" icon={FaGithub}>
              GitHub
            </Button>
          </div>
        </div>
      </GlowCard>
    </Tilt>
  );
}