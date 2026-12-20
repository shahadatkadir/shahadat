import { lazy, Suspense, useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3 } from "three";
import TechBlock from "./TechBlock";
import { onBurst, orbitHome, pointer } from "./store";

// Physics version is loaded only on desktop (keeps the mobile bundle small).
const PhysicsIcons = lazy(() => import("./PhysicsIcons"));

// Light version for mobile: same motion, no physics engine.
function SimpleIcon({ item, index, count, layoutRef }) {
  const group = useRef(null);
  const inner = useRef(null);
  const sim = useRef(null);

  if (!sim.current) {
    const p = orbitHome(index, count, 0, layoutRef.current, { x: 0, y: 0, z: 0 });
    sim.current = {
      p: new Vector3(p.x, p.y, p.z),
      v: new Vector3(),
      spin: 0,
      home: { x: 0, y: 0, z: 0 },
    };
  }

  useEffect(
    () =>
      onBurst(({ x, y }) => {
        const s = sim.current;
        let dx = s.p.x - x;
        let dy = s.p.y - y;
        const dist = Math.hypot(dx, dy) || 0.001;
        dx /= dist;
        dy /= dist;
        const power = 4 + 8 / (1 + dist);
        s.v.x += dx * power;
        s.v.y += dy * power;
        s.v.z += (Math.random() - 0.3) * 2;
        s.spin = (Math.random() > 0.5 ? 1 : -1) * 10;
      }),
    []
  );

  useFrame((state, delta) => {
    const g = group.current;
    const n = inner.current;
    if (!g || !n) return;
    const s = sim.current;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const L = layoutRef.current;
    const h = orbitHome(index, count, t, L, s.home);
    const damp = Math.exp(-1.8 * dt);
    const k = 7;

    s.v.x = (s.v.x + (h.x - s.p.x) * k * dt) * damp;
    s.v.y = (s.v.y + (h.y - s.p.y) * k * dt) * damp;
    s.v.z = (s.v.z + (h.z - s.p.z) * k * dt) * damp;
    s.p.x += s.v.x * dt;
    s.p.y += s.v.y * dt;
    s.p.z += s.v.z * dt;
    g.position.copy(s.p);

    s.spin *= Math.exp(-2.2 * dt);
    n.rotation.z = (n.rotation.z + s.spin * dt) * Math.exp(-1.5 * dt);
    n.rotation.y = Math.sin(t * 0.9 + index) * 0.3 + pointer.sx * 0.6;
    n.rotation.x = Math.cos(t * 0.7 + index) * 0.12 - pointer.sy * 0.45;
    n.scale.setScalar(L.s);
  });

  return (
    <group ref={group}>
      <group ref={inner}>
        <TechBlock label={item.label} color={item.color} />
      </group>
    </group>
  );
}

export default function FloatingIcons({ tech = [], layoutRef, physics }) {
  if (physics) {
    return (
      <Suspense fallback={null}>
        <PhysicsIcons tech={tech} layoutRef={layoutRef} />
      </Suspense>
    );
  }
  return (
    <>
      {tech.map((item, i) => (
        <SimpleIcon key={item.label} item={item} index={i} count={tech.length} layoutRef={layoutRef} />
      ))}
    </>
  );
}