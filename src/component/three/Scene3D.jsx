import { Component, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Color } from "three";
import useMediaQuery from "@/hooks/useMediaQuery";
import GridFloor from "./GridFloor";
import NeonRings from "./NeonRings";
import ParticleField from "./ParticleField";
import HeroShape from "./HeroShape";
import FloatingIcons from "./FloatingIcons";
import ClickBurst from "./ClickBurst";
import Acts from "./Acts";
import { SECTION_IDS, ease, planeSize, pointer, scene } from "./store";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// Light colors for each section: [key light, fill light]
const PALETTE = [
  ["#ff2bd6", "#2d6bff"],
  ["#8b2cff", "#ff2bd6"],
  ["#2d6bff", "#8b2cff"],
  ["#ff2bd6", "#8b2cff"],
  ["#2d6bff", "#ff2bd6"],
  ["#8b2cff", "#2d6bff"],
  ["#ff2bd6", "#2d6bff"],
];

// If WebGL or the physics engine fails, hide the scene instead of crashing the page.
class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.warn("3D scene disabled:", error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function World({ tech, light }) {
  const layoutRef = useRef({ cx: 0, cy: 0, photoR: 1.9, s: 0.75, rx: 3, ry: 2.5, fade: 1 });
  const photoRef = useRef(null);
  const keyLight = useRef(null);
  const fillLight = useRef(null);
  const colors = useMemo(
    () => ({ a: new Color(), b: new Color() }),
    []
  );

  // Remember where each section sits on the page
  useEffect(() => {
    const measure = () => {
      SECTION_IDS.forEach((id, i) => {
        const el = document.getElementById(id);
        if (!el) {
          scene.bounds[i] = null;
          return;
        }
        const r = el.getBoundingClientRect();
        scene.bounds[i] = { top: r.top + window.scrollY, bottom: r.bottom + window.scrollY };
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    const t1 = setTimeout(measure, 600);
    const t2 = setTimeout(measure, 2000);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Mouse position (-1..1)
  useEffect(() => {
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const { camera, size } = state;
    const vh = window.innerHeight;

    // 1) Which section is on screen? Smooth weight per act.
    const y = window.scrollY + vh * 0.5;
    const fade = vh * 0.35;
    const k = Math.min(1, delta * 5);
    let dom = 0;
    for (let i = 0; i < SECTION_IDS.length; i++) {
      const b = scene.bounds[i];
      let target = 0;
      if (b) {
        const d = y < b.top ? b.top - y : y > b.bottom ? y - b.bottom : 0;
        target = clamp(1 - d / fade, 0, 1);
      }
      scene.w[i] += (target - scene.w[i]) * k;
      if (scene.w[i] > scene.w[dom]) dom = i;
    }
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    scene.p = clamp(window.scrollY / maxScroll, 0, 1);

    // 2) Mouse smoothing + camera that travels with the scroll
    const km = Math.min(1, delta * 4);
    pointer.sx += (pointer.x - pointer.sx) * km;
    pointer.sy += (pointer.y - pointer.sy) * km;
    camera.position.set(
      Math.sin(scene.p * Math.PI * 2) * 0.6 + pointer.sx * 0.25,
      Math.sin(scene.p * Math.PI * 4) * 0.3 + pointer.sy * 0.15,
      9 - Math.sin(scene.p * Math.PI) * 1.2
    );

    // 3) Orbit layout around the real hero photo (measured every frame)
    let el = photoRef.current;
    if (!el || !el.isConnected) el = photoRef.current = document.querySelector("[data-hero-photo]");
    const L = layoutRef.current;
    const fadeHero = ease(scene.w[0]);
    if (el) {
      const r = el.getBoundingClientRect();
      const { w: W, h: H } = planeSize(camera, size.width / size.height);
      const upp = H / size.height;
      const cx = camera.position.x + (r.left + r.width / 2 - size.width / 2) * upp;
      const cy = camera.position.y - (r.top + r.height / 2 - size.height / 2) * upp;
      const photoR = (r.width / 2) * upp;
      const s = clamp(photoR * 0.3, 0.28, 0.62);
      let rx = photoR * 1.3 + s * 0.5;
      rx = Math.max(photoR * 0.95, Math.min(rx, W / 2 - Math.abs(cx - camera.position.x) - s * 0.85));
      L.cx = cx;
      L.cy = cy;
      L.photoR = photoR;
      L.rx = rx;
      L.ry = photoR * 1.15 + s * 0.4;
      L.s = Math.max(0.0001, s * fadeHero);
    }
    L.fade = fadeHero;

    // 4) Light colors follow the current section
    const pal = PALETTE[dom];
    if (keyLight.current) keyLight.current.color.lerp(colors.a.set(pal[0]), k * 0.6);
    if (fillLight.current) fillLight.current.color.lerp(colors.b.set(pal[1]), k * 0.6);
  });

  return (
    <>
      <fog attach="fog" args={["#07031a", 10, 38]} />
      <ambientLight intensity={0.9} />
      <pointLight ref={keyLight} position={[-6, 3, 5]} intensity={70} color="#ff2bd6" />
      <pointLight ref={fillLight} position={[6, -2, 5]} intensity={70} color="#2d6bff" />

      {/* Always on */}
      <GridFloor />
      <NeonRings light={light} />
      <ParticleField count={light ? 60 : 220} />

      {/* Home */}
      <HeroShape layoutRef={layoutRef} />
      <FloatingIcons tech={tech} layoutRef={layoutRef} physics={!light} />

      {/* About ... Contact */}
      <Acts light={light} />

      <ClickBurst />
    </>
  );
}

// One fixed canvas behind the whole page.
export default function Scene3D({ tech = [] }) {
  const light = !useMediaQuery("(min-width: 768px)");

  return (
    <SceneBoundary>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <Canvas
          dpr={light ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 9], fov: 50, near: 0.1, far: 80 }}
          gl={{ alpha: true, antialias: !light, powerPreference: "high-performance" }}
          onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        >
          <World tech={tech} light={light} />
        </Canvas>
      </div>
    </SceneBoundary>
  );
}