import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { BallCollider, Physics, RigidBody } from "@react-three/rapier";
import TechBlock from "./TechBlock";
import { onBurst, orbitHome, pointer } from "./store";

function PhysicsIcon({ item, index, count, layoutRef }) {
  const body = useRef(null);
  const inner = useRef(null);
  const spin = useRef(0);
  const home = useRef({ x: 0, y: 0, z: 0 });
  const [start] = useState(() =>
    orbitHome(index, count, 0, layoutRef.current, { x: 0, y: 0, z: 0 })
  );

  // Click: push this block away from the click point
  useEffect(
    () =>
      onBurst(({ x, y }) => {
        const b = body.current;
        if (!b) return;
        const p = b.translation();
        const v = b.linvel();
        let dx = p.x - x;
        let dy = p.y - y;
        const dist = Math.hypot(dx, dy) || 0.001;
        dx /= dist;
        dy /= dist;
        const power = 6 + 12 / (1 + dist);
        b.setLinvel(
          { x: v.x + dx * power, y: v.y + dy * power, z: v.z + (Math.random() - 0.3) * 3 },
          true
        );
        spin.current = (Math.random() > 0.5 ? 1 : -1) * 10;
      }),
    []
  );

  useFrame((state, delta) => {
    const b = body.current;
    const g = inner.current;
    if (!b || !g) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const L = layoutRef.current;
    const h = orbitHome(index, count, t, L, home.current);

    // Soft spring pulls the block back to its orbit slot after a burst
    const p = b.translation();
    const v = b.linvel();
    const damp = Math.exp(-1.8 * dt);
    const k = 7;
    b.setLinvel(
      {
        x: (v.x + (h.x - p.x) * k * dt) * damp,
        y: (v.y + (h.y - p.y) * k * dt) * damp,
        z: (v.z + (h.z - p.z) * k * dt) * damp,
      },
      true
    );

    spin.current *= Math.exp(-2.2 * dt);
    g.rotation.z = (g.rotation.z + spin.current * dt) * Math.exp(-1.5 * dt);
    g.rotation.y = Math.sin(t * 0.9 + index) * 0.3 + pointer.sx * 0.6;
    g.rotation.x = Math.cos(t * 0.7 + index) * 0.12 - pointer.sy * 0.45;
    g.scale.setScalar(L.s);
  });

  return (
    <RigidBody
      ref={body}
      position={[start.x, start.y, start.z]}
      colliders={false}
      lockRotations
      linearDamping={0.2}
    >
      <BallCollider args={[0.6]} restitution={0.8} />
      <group ref={inner}>
        <TechBlock label={item.label} color={item.color} />
      </group>
    </RigidBody>
  );
}

export default function PhysicsIcons({ tech, layoutRef }) {
  return (
    <Physics gravity={[0, 0, 0]}>
      {tech.map((item, i) => (
        <PhysicsIcon
          key={item.label}
          item={item}
          index={i}
          count={tech.length}
          layoutRef={layoutRef}
        />
      ))}
    </Physics>
  );
}