import { lazy, Suspense, useState } from "react";
import { useReducedMotion } from "framer-motion";
import profile from "@/data/profile";
import skillCategories from "@/data/skills";

import education from "@/data/education";

import SectionTitle from "@/component/ui/SectionTitle";
import SkillTabs from "@/component/ui/SkillTabs";
import SkillCard from "@/component/ui/SkillCard";


import TimelineItem from "@/component/ui/TimelineItem";
import FloatingContact from "@/component/ui/FloatingContact";
import Navbar from "@/component/layout/Navbar";
import Footer from "@/component/sections/Footer";
import Hero from "@/component/sections/Hero";
import About from "@/component/sections/About";
import Contact from "@/component/sections/Contact";
import CSSLab from "./component/sections/CSSLab";
import Projects from "./component/sections/Projects";

// The one global 3D background (loaded after the page paints)
const Scene3D = lazy(() => import("@/component/three/Scene3D"));

export default function App() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(skillCategories[0].id);
  const current = skillCategories.find((c) => c.id === active);

  return (
    <>
      {!reduce && (
        <Suspense fallback={null}>
          <Scene3D tech={profile.heroTech} />
        </Suspense>
      )}

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />

        <section id="skills" className="section scroll-mt-16">
          <SectionTitle {...profile.sections.skills} />
          <SkillTabs
            categories={skillCategories}
            active={active}
            onChange={setActive}
          />
          <div
            id="skill-panel"
            role="tabpanel"
            aria-labelledby={`skill-tab-${active}`}
            key={active}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {current.skills.map((s, i) => (
              <SkillCard key={s.name} skill={s} index={i} />
            ))}
          </div>
        </section>

       <CSSLab/>

        <Projects/>

        <section id="education" className="section scroll-mt-16">
          <SectionTitle {...profile.sections.education} />
          <ol className="relative mx-auto max-w-4xl">
            {education.map((e, i) => (
              <TimelineItem
                key={e.id}
                item={e}
                index={i}
                isLast={i === education.length - 1}
              />
            ))}
          </ol>
        </section>

        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
      <FloatingContact />
    </>
  );
}
