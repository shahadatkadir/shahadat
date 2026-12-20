// Each demo: id (used by DemoCard to pick the live preview), title, tag, description, code (shown in "View code").
const cssDemos = [
  {
    id: "grid-subgrid",
    title: "Grid + Subgrid",
    tag: "Layout",
    description: "Nested cards that share the parent's row tracks, so every title and button line up.",
    code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto 1fr auto;
  gap: 12px;
}
.card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid; /* align with siblings */
}`,
  },
  {
    id: "glassmorphism",
    title: "Glassmorphism",
    tag: "Visual",
    description: "Frosted glass panel with blur, saturation and a soft inner border.",
    code: `.glass {
  background: rgb(255 255 255 / 0.08);
  backdrop-filter: blur(16px) saturate(160%);
  border: 1px solid rgb(255 255 255 / 0.18);
  border-radius: 20px;
  box-shadow: 0 8px 32px rgb(139 44 255 / 0.35);
}`,
  },
  {
    id: "transform-3d",
    title: "3D Transforms",
    tag: "Transform",
    description: "A pure CSS cube with perspective, rotating on both axes.",
    code: `.scene { perspective: 600px; }
.cube {
  transform-style: preserve-3d;
  animation: spin 8s linear infinite;
}
.face { position: absolute; inset: 0; }
.front { transform: translateZ(50px); }
.right { transform: rotateY(90deg) translateZ(50px); }
@keyframes spin {
  to { transform: rotateX(360deg) rotateY(360deg); }
}`,
  },
  {
    id: "scroll-driven",
    title: "Scroll-driven Animation",
    tag: "Animation",
    description: "Animation progress tied to scroll position, with no JavaScript.",
    code: `.scroller { overflow-y: auto; }
.bar {
  position: sticky;
  top: 0;
  transform: scaleX(0);
  transform-origin: left;
  animation: grow linear both;
  animation-timeline: scroll(nearest);
}
@keyframes grow {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}`,
  },
  {
    id: "container-queries",
    title: "Container Queries",
    tag: "Responsive",
    description: "The component adapts to its own width, not the viewport. Resize the box.",
    code: `.wrap { container-type: inline-size; resize: horizontal; }
.item { display: grid; gap: 8px; }
@container (min-width: 320px) {
  .item { grid-template-columns: 80px 1fr; }
}`,
  },
  {
    id: "clip-mask",
    title: "Clip-path + Mask",
    tag: "Shapes",
    description: "Morphing polygon shape plus a gradient mask fade on the same element.",
    code: `.shape {
  clip-path: polygon(50% 0, 100% 38%, 82% 100%, 18% 100%, 0 38%);
  transition: clip-path 0.6s ease;
}
.shape:hover {
  clip-path: polygon(50% 0, 100% 0, 100% 100%, 0 100%, 0 0);
}
.fade {
  mask-image: linear-gradient(to bottom, #000 60%, transparent);
}`,
  },
  {
    id: "has-variables",
    title: "Variables + :has()",
    tag: "Logic",
    description: "The parent restyles itself based on which option is checked, using only CSS.",
    code: `.panel { --accent: #8b2cff; background: color-mix(in srgb, var(--accent) 25%, #07031a); }
.panel:has(#magenta:checked) { --accent: #ff2bd6; }
.panel:has(#blue:checked)    { --accent: #2d6bff; }`,
  },
  {
    id: "keyframes-fx",
    title: "Keyframe Effects",
    tag: "Animation",
    description: "A glowing gradient border that orbits the card, built from a conic gradient.",
    code: `@property --angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
.card {
  border: 2px solid transparent;
  background:
    linear-gradient(#07031a, #07031a) padding-box,
    conic-gradient(from var(--angle), #8b2cff, #ff2bd6, #2d6bff, #8b2cff) border-box;
  animation: orbit 4s linear infinite;
}
@keyframes orbit { to { --angle: 360deg; } }`,
  },
];

export default cssDemos;