import { useRef, useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import profile from "@/data/profile";
import projects from "@/data/projects";
import SectionTitle from "../ui/SectionTitle";
import RevealCard from "../ui/RevealCard";
import ProjectCard from "../ui/ProjectCard";
import Button from "../ui/Button";

const INITIAL = 6; // cards shown first (two rows on desktop)
const STEP = 3; // cards added per "Show more"
const directions = ["left", "bottom", "right"];

export default function Projects() {
  const sectionRef = useRef(null);
  const [count, setCount] = useState(INITIAL);

  const visible = projects.slice(0, count);
  const hasMore = count < projects.length;

  const showLess = () => {
    setCount(INITIAL);
    // Jump back to the top of the section so the user is not left far below
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="projects" ref={sectionRef} className="section scroll-mt-16">
      <SectionTitle {...profile.sections.projects} />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, i) => (
          <RevealCard
            key={p.id}
            direction={directions[i % directions.length]}
            delay={(i % STEP) * 0.08}
            className="h-full"
          >
            <ProjectCard project={p} />
          </RevealCard>
        ))}
      </div>

      {/* Only needed when there are more projects than the first batch */}
      {projects.length > INITIAL && (
        <div className="mt-10 flex flex-col items-center gap-4">
          <p aria-live="polite" className="font-mono text-xs text-muted">
            Showing {visible.length} of {projects.length}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {hasMore && (
              <Button
                variant="ghost"
                icon={FaChevronDown}
                onClick={() => setCount((c) => Math.min(c + STEP, projects.length))}
              >
                Show more
              </Button>
            )}
            {count > INITIAL && (
              <Button variant="ghost" icon={FaChevronUp} onClick={showLess}>
                Show less
              </Button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}