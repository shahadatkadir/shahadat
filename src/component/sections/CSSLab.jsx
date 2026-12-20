import { useRef, useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import profile from "@/data/profile";
import cssDemos from "@/data/cssDemos";
import tailwindDemos from "@/data/tailwindDemos";
import SectionTitle from "../ui/SectionTitle";
import RevealCard from "../ui/RevealCard";
import DemoCard from "../ui/DemoCard";
import Button from "../ui/Button";

const INITIAL = 3; // cards shown first
const STEP = 3; // cards added per "Show more"
const directions = ["left", "bottom", "right"];

const tabs = [
  { id: "css", label: "CSS", list: cssDemos },
  { id: "tailwind", label: "Tailwind", list: tailwindDemos },
];

export default function CSSLab() {
  const sectionRef = useRef(null);
  const [tab, setTab] = useState("css");
  const [count, setCount] = useState(INITIAL);

  const current = tabs.find((t) => t.id === tab);
  const visible = current.list.slice(0, count);
  const hasMore = count < current.list.length;

  const changeTab = (id) => {
    setTab(id);
    setCount(INITIAL);
  };

  const showLess = () => {
    setCount(INITIAL);
    // Jump back to the top of the section so the user is not left far below
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="csslab" ref={sectionRef} className="section scroll-mt-16">
      <SectionTitle {...profile.sections.csslab} />

      {/* Tabs */}
      <div role="tablist" aria-label="Lab topics" className="mb-8 flex justify-center gap-2">
        {tabs.map((t) => {
          const selected = tab === t.id;
          return (
            <button
              key={t.id}
              id={`lab-tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls="lab-panel"
              onClick={() => changeTab(t.id)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all ${
                selected
                  ? "border-transparent bg-neon-gradient text-white shadow-neon-violet"
                  : "border-white/15 text-muted hover:border-magenta/60 hover:text-snow"
              }`}
            >
              {t.label} <span className="font-mono text-xs opacity-80">({t.list.length})</span>
            </button>
          );
        })}
      </div>

      {/* Cards */}
      <div
        id="lab-panel"
        role="tabpanel"
        aria-labelledby={`lab-tab-${tab}`}
        key={tab}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {visible.map((demo, i) => (
          <RevealCard
            key={demo.id}
            direction={directions[i % directions.length]}
            delay={(i % STEP) * 0.08}
            className="h-full"
          >
            <DemoCard demo={demo} />
          </RevealCard>
        ))}
      </div>

      {/* Show more / less */}
      <div className="mt-10 flex flex-col items-center gap-4">
        <p aria-live="polite" className="font-mono text-xs text-muted">
          Showing {visible.length} of {current.list.length}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {hasMore && (
            <Button
              variant="ghost"
              icon={FaChevronDown}
              onClick={() => setCount((c) => Math.min(c + STEP, current.list.length))}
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
    </section>
  );
}