import { useState } from "react";

// Live previews built only with Tailwind classes (that is the point of this tab).

function Arbitrary() {
  return (
    <div className="flex w-full items-center justify-center gap-4">
      <div className="size-20 shrink-0 rounded-2xl bg-[conic-gradient(from_0deg,#8b2cff,#ff2bd6,#2d6bff,#8b2cff)] shadow-[0_0_30px_#8b2cff]" />
      <p className="w-[calc(100%-6rem)] max-w-[11rem] text-xs leading-relaxed text-snow [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]">
        Arbitrary values let you write any CSS value in the class itself, even calc(), gradients and
        shadows, so you rarely leave your markup.
      </p>
    </div>
  );
}

function GroupPeer() {
  return (
    <div className="flex w-full flex-col items-center gap-4 text-xs">
      <div className="group/card flex w-full max-w-[14rem] cursor-pointer items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 transition-colors hover:border-magenta">
        <span className="font-semibold">Hover this card</span>
        <span className="text-magenta opacity-0 transition-all group-hover/card:translate-x-1 group-hover/card:opacity-100">
          →
        </span>
      </div>

      <label className="flex cursor-pointer items-center gap-3">
        <input type="checkbox" className="peer sr-only" />
        <span className="relative h-6 w-11 rounded-full bg-white/15 transition-colors after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:transition-transform after:content-[''] peer-checked:bg-magenta peer-checked:after:translate-x-5 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white" />
        <span className="text-muted peer-checked:text-snow">Peer toggle</span>
      </label>
    </div>
  );
}

function HasVariant() {
  const options = ["Basic", "Pro", "Team"];
  return (
    <div role="radiogroup" aria-label="Plan" className="flex w-full max-w-[18rem] gap-2">
      {options.map((o, i) => (
        <label
          key={o}
          className="flex flex-1 cursor-pointer flex-col items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2 py-3 text-xs transition-colors has-[:checked]:border-magenta has-[:checked]:bg-magenta/15 has-[:checked]:shadow-neon-magenta has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-white"
        >
          <input type="radio" name="tw-plan" defaultChecked={i === 1} className="sr-only" />
          <span className="font-semibold">{o}</span>
          <span className="text-muted">Level {i + 1}</span>
        </label>
      ))}
    </div>
  );
}

function DataAria() {
  const [on, setOn] = useState(true);
  return (
    <div className="flex flex-col items-center gap-3 text-xs">
      <button
        type="button"
        aria-pressed={on}
        data-state={on ? "on" : "off"}
        onClick={() => setOn((v) => !v)}
        className="rounded-full border border-white/20 px-5 py-2 font-semibold transition-all data-[state=on]:border-transparent data-[state=on]:bg-neon-gradient data-[state=on]:text-white data-[state=on]:shadow-neon-violet data-[state=off]:text-muted aria-[pressed=false]:opacity-70"
      >
        {on ? "Notifications on" : "Notifications off"}
      </button>
      <p className="font-mono text-muted">data-state: {on ? "on" : "off"}</p>
    </div>
  );
}

function ArbitraryVariants() {
  return (
    <ul className="w-full max-w-[16rem] space-y-1 text-xs [&>li:last-child]:text-magenta [&>li:nth-child(even)]:bg-white/5 [&>li:nth-child(odd)]:bg-violet/20 [&>li]:flex [&>li]:items-center [&>li]:justify-between [&>li]:rounded-lg [&>li]:px-3 [&>li]:py-2 [&_span]:font-mono [&_span]:text-muted">
      <li>
        Laravel <span>v11</span>
      </li>
      <li>
        Tailwind <span>v3.4</span>
      </li>
      <li>
        MySQL <span>v8</span>
      </li>
      <li>
        React <span>v18</span>
      </li>
    </ul>
  );
}

function AnimateResponsive() {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="size-14 rounded-2xl bg-neon-gradient shadow-neon-magenta motion-safe:animate-float" />
      <div className="relative h-2 w-40 overflow-hidden rounded-full bg-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-magenta to-transparent motion-safe:animate-shimmer" />
      </div>
      <p className="text-center text-xs text-muted max-sm:text-[10px] min-[480px]:text-sm">
        Resize the window to see this text change size.
      </p>
    </div>
  );
}

const tailwindPreviews = {
  "tw-arbitrary": Arbitrary,
  "tw-group-peer": GroupPeer,
  "tw-has": HasVariant,
  "tw-data-aria": DataAria,
  "tw-arbitrary-variants": ArbitraryVariants,
  "tw-animate": AnimateResponsive,
};

export default tailwindPreviews;