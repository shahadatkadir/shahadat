import { useId, useState } from "react";
import { FaCode } from "react-icons/fa";
import GlowCard from "./GlowCard";
import "./demos.css";
import tailwindPreviews from "./TailwindPreviews";

function GridSubgrid() {
  const items = [
    ["Fast", "Short text.", "Open"],
    ["Flexible layouts", "A longer paragraph that wraps onto several lines to show the alignment.", "Open"],
    ["Clean", "Medium length text here.", "Open"],
  ];
  return (
    <div className="dm-subgrid">
      {items.map(([title, text, btn]) => (
        <div key={title} className="dm-subgrid__card">
          <span className="dm-subgrid__title">{title}</span>
          <span className="dm-subgrid__text">{text}</span>
          <span className="dm-subgrid__btn">{btn}</span>
        </div>
      ))}
    </div>
  );
}

function Glass() {
  return (
    <div className="dm-glass-wrap">
      <span className="dm-glass-blob dm-glass-blob--a" />
      <span className="dm-glass-blob dm-glass-blob--b" />
      <div className="dm-glass">
        <strong>Frosted glass</strong>
        <div style={{ opacity: 0.8 }}>blur + saturate</div>
      </div>
    </div>
  );
}

function Cube() {
  const faces = [
    ["front", "CSS"],
    ["back", "3D"],
    ["right", "UI"],
    ["left", "FX"],
    ["top", "JS"],
    ["bottom", "HTML"],
  ];
  return (
    <div className="dm-scene">
      <div className="dm-cube">
        {faces.map(([side, label]) => (
          <div key={side} className={`dm-face dm-face--${side}`}>
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

function ScrollDriven() {
  return (
    <div className="dm-scroll" tabIndex={0} aria-label="Scrollable demo area">
      <div className="dm-scroll__bar" />
      <div className="dm-scroll__body">
        <p>Scroll inside this box. The bar on top grows with your scroll position.</p>
        <p>No JavaScript is used for this animation.</p>
        <p>It runs on the compositor, so it stays smooth.</p>
        <p>Keep scrolling to fill the bar.</p>
        <p>Done.</p>
      </div>
    </div>
  );
}

function ContainerQuery() {
  return (
    <div className="dm-cq-wrap">
      <div className="dm-cq">
        <div className="dm-cq__img" />
        <div>
          <p className="dm-cq__title">Adaptive card</p>
          <p className="dm-cq__text">
            Layout: <span className="dm-cq__mode" />
          </p>
          <p className="dm-cq__text">Drag the bottom-right corner to resize.</p>
        </div>
      </div>
    </div>
  );
}

function ClipMask() {
  return (
    <div className="dm-clip">
      <div className="dm-shape" aria-label="Hover to morph the shape" />
      <p className="dm-fade">
        This text fades out with a gradient mask. The same technique works on images, cards and
        lists.
      </p>
    </div>
  );
}

function HasVariables() {
  return (
    <div className="dm-has">
      <div className="dm-has__orb" />
      <div className="dm-has__opts" role="radiogroup" aria-label="Accent color">
        <label>
          <input type="radio" name="dm-accent" id="violet" defaultChecked />
          <span>Violet</span>
        </label>
        <label>
          <input type="radio" name="dm-accent" id="magenta" />
          <span>Magenta</span>
        </label>
        <label>
          <input type="radio" name="dm-accent" id="blue" />
          <span>Blue</span>
        </label>
      </div>
    </div>
  );
}

function Orbit() {
  return (
    <div className="dm-orbit">
      <strong>Orbiting border</strong>
      <div style={{ opacity: 0.8 }}>conic-gradient + @property</div>
    </div>
  );
}

const previews = {
  "grid-subgrid": GridSubgrid,
  glassmorphism: Glass,
  "transform-3d": Cube,
  "scroll-driven": ScrollDriven,
  "container-queries": ContainerQuery,
  "clip-mask": ClipMask,
  "has-variables": HasVariables,
  "keyframes-fx": Orbit,
};

export default function DemoCard({ demo }) {
  const [open, setOpen] = useState(false);
  const codeId = useId();
  const Preview = previews[demo.id] ?? tailwindPreviews[demo.id];

  return (
    <GlowCard className="h-full p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold">{demo.title}</h3>
        <span className="shrink-0 rounded-full border border-electric/50 bg-electric/10 px-2.5 py-0.5 font-mono text-xs text-snow">
          {demo.tag}
        </span>
      </div>
      <p className="mt-2 text-sm text-muted">{demo.description}</p>

      <div className="mt-4 grid min-h-[11rem] place-items-center overflow-hidden rounded-xl border border-white/10 bg-black/30 p-3">
        {Preview ? <Preview /> : null}
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={codeId}
        onClick={() => setOpen((v) => !v)}
        className="mt-4 inline-flex items-center gap-2 self-start rounded-full border border-violet/60 px-4 py-2 text-sm font-semibold transition-colors hover:border-magenta hover:text-magenta"
      >
        <FaCode aria-hidden="true" />
        {open ? "Hide code" : "View code"}
      </button>

      <div
        id={codeId}
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows] duration-300 ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <pre
            tabIndex={open ? 0 : -1}
            className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-4 font-mono text-xs leading-relaxed text-snow/90"
          >
            <code>{demo.code}</code>
          </pre>
        </div>
      </div>
    </GlowCard>
  );
}