// Advanced Tailwind topics. Each id must have a preview in ui/TailwindPreviews.jsx.
const tailwindDemos = [
  {
    id: "tw-arbitrary",
    group: "tailwind",
    title: "Arbitrary Values",
    tag: "Tailwind",
    description: "Write any CSS value right inside the class: gradients, shadows, calc() and even masks.",
    code: `<div class="size-20 rounded-2xl
  bg-[conic-gradient(from_0deg,#8b2cff,#ff2bd6,#2d6bff,#8b2cff)]
  shadow-[0_0_30px_#8b2cff]"></div>

<p class="w-[calc(100%-6rem)]
  [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]">
  ...
</p>`,
  },
  {
    id: "tw-group-peer",
    group: "tailwind",
    title: "Group & Peer",
    tag: "Tailwind",
    description: "Style a child from its parent's hover (named group) or from a sibling's state (peer).",
    code: `<div class="group/card hover:border-magenta">
  <span class="opacity-0 group-hover/card:opacity-100">→</span>
</div>

<label>
  <input type="checkbox" class="peer sr-only" />
  <span class="bg-white/15 peer-checked:bg-magenta"></span>
</label>`,
  },
  {
    id: "tw-has",
    group: "tailwind",
    title: "has-[] Variant",
    tag: "Tailwind",
    description: "The parent restyles itself when a child is checked or focused. No JavaScript needed.",
    code: `<label class="border-white/15
  has-[:checked]:border-magenta
  has-[:checked]:bg-magenta/15
  has-[:focus-visible]:outline">
  <input type="radio" class="sr-only" />
  Pro
</label>`,
  },
  {
    id: "tw-data-aria",
    group: "tailwind",
    title: "Data & ARIA Variants",
    tag: "Tailwind",
    description: "Style by state attributes. Keeps your markup accessible and your classes readable.",
    code: `<button
  data-state="on"
  aria-pressed="true"
  class="data-[state=on]:bg-neon-gradient
         data-[state=off]:text-muted
         aria-[pressed=false]:opacity-70">
  Notifications on
</button>`,
  },
  {
    id: "tw-arbitrary-variants",
    group: "tailwind",
    title: "Arbitrary Variants",
    tag: "Tailwind",
    description: "Target children with CSS selectors inside the parent's classes, no extra class names.",
    code: `<ul class="[&>li]:px-3 [&>li]:py-2
  [&>li:nth-child(odd)]:bg-violet/20
  [&>li:last-child]:text-magenta
  [&_span]:font-mono">
  <li>Laravel <span>v11</span></li>
  ...
</ul>`,
  },
  {
    id: "tw-animate",
    group: "tailwind",
    title: "Animation & Breakpoints",
    tag: "Tailwind",
    description: "Custom keyframes from the config, reduced-motion safety and one-off breakpoints.",
    code: `<!-- float and shimmer are defined in tailwind.config.js -->
<div class="motion-safe:animate-float"></div>
<div class="motion-safe:animate-shimmer"></div>

<p class="max-sm:text-[10px] min-[480px]:text-sm">
  Resize the window
</p>`,
  },
];

export default tailwindDemos;