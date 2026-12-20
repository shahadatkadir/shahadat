import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { AdditiveBlending, Color, Object3D } from "three";
import { onBurst, pointer, scene } from "./store";

const VIOLET = "#8b2cff";
const MAGENTA = "#ff2bd6";
const BLUE = "#2d6bff";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// Shared material flags: glowing, no fog, no depth fighting
const mat = {
  transparent: true,
  toneMapped: false,
  fog: false,
  depthWrite: false,
};

function circlePoints(radius, segments) {
  return Array.from({ length: segments + 1 }, (_, i) => {
    const a = (i / segments) * Math.PI * 2;
    return [Math.cos(a) * radius, Math.sin(a) * radius, 0];
  });
}

// One camera lens: focus ring with ticks, aperture iris, glass, crosshair, REC dot.
function Lens({ side, light }) {
  const root = useRef(null);
  const focus = useRef(null);
  const arcs = useRef(null);
  const iris = useRef(null);
  const dot = useRef(null);
  const ticks = useRef(null);
  const shutter = useRef(0);

  const viewport = useThree((s) => s.viewport);
  const dummy = useMemo(() => new Object3D(), []);
  const dashed = useMemo(() => circlePoints(2.2, 96), []);
  const TICKS = light ? 36 : 72;
  const scale = clamp(viewport.width / 15, 0.45, 1) * 0.78 * (light ? 0.8 : 1);

  // Lay out the tick marks once
  useEffect(() => {
    const m = ticks.current;
    if (!m) return;
    const c = new Color();
    for (let i = 0; i < TICKS; i++) {
      const a = (i / TICKS) * Math.PI * 2;
      const major = i % 6 === 0;
      dummy.position.set(Math.cos(a) * 2.6, Math.sin(a) * 2.6, 0);
      dummy.rotation.set(0, 0, a);
      dummy.scale.set(major ? 0.3 : 0.14, major ? 0.03 : 0.018, 1);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      m.setColorAt(i, c.set(major ? MAGENTA : "#b9a3ff"));
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [TICKS, dummy]);
  // Dim the whole lens so it stays in the background
  useEffect(() => {
    root.current?.traverse((o) => {
      const m = o.material;
      if (m && m.transparent && !m.userData.dimmed) {
        m.userData.dimmed = true;
        m.opacity *= 0.6;
      }
    });
  }, []);
  // Click = shutter snap
  useEffect(
    () =>
      onBurst(() => {
        shutter.current = 1;
      }),
    [],
  );

  useFrame((state, delta) => {
    const r = root.current;
    if (!r) return;
    const t = state.clock.elapsedTime;

    // Sits on the page edge, drifts with scroll, turns toward the mouse
    r.position.set(
      side * viewport.width * 0.7,
      viewport.height * 0.04 +
        Math.sin(t * 0.4 + side) * 0.25 -
        (scene.p - 0.5) * 1.6,
      -3,
    );
    r.rotation.y = -side * 0.55 + pointer.sx * 0.25;
    r.rotation.x = -pointer.sy * 0.2;
    r.scale.setScalar(scale);

    shutter.current *= Math.exp(-5 * delta);
    if (focus.current) focus.current.rotation.z += delta * 0.25 * side;
    if (arcs.current) arcs.current.rotation.z -= delta * 0.4 * side;
    if (iris.current) {
      iris.current.rotation.z += delta * 0.2;
      const open =
        0.78 + Math.sin(t * 0.8 + side) * 0.16 - shutter.current * 0.55;
      iris.current.scale.setScalar(Math.max(0.2, open));
    }
    if (dot.current) dot.current.visible = Math.floor(t * 1.6) % 2 === 0;
  });

  return (
    <group ref={root}>
      {/* Outer barrel */}
      <mesh>
        <torusGeometry args={[3.05, 0.03, 8, 160]} />
        <meshBasicMaterial color={VIOLET} opacity={0.9} {...mat} />
      </mesh>
      <group ref={arcs}>
        <mesh>
          <torusGeometry args={[3.3, 0.05, 8, 120, Math.PI * 1.1]} />
          <meshBasicMaterial color={MAGENTA} opacity={0.9} {...mat} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[3.3, 0.05, 8, 120, Math.PI * 0.5]} />
          <meshBasicMaterial color={BLUE} opacity={0.9} {...mat} />
        </mesh>
      </group>

      {/* Focus ring ticks */}
      <group ref={focus}>
        <instancedMesh
          ref={ticks}
          args={[null, null, TICKS]}
          frustumCulled={false}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#ffffff" opacity={0.85} {...mat} />
        </instancedMesh>
      </group>

      <Line
        points={dashed}
        color={BLUE}
        lineWidth={1.5}
        dashed
        dashSize={0.18}
        gapSize={0.14}
        transparent
        opacity={0.8}
      />

      {/* Aperture iris: octagon + 8 blades, opens and closes */}
      <group ref={iris}>
        <mesh rotation={[0, 0, Math.PI / 8]}>
          <torusGeometry args={[1.5, 0.025, 4, 8]} />
          <meshBasicMaterial color={MAGENTA} opacity={0.95} {...mat} />
        </mesh>
        {Array.from({ length: 8 }, (_, i) => (
          <group key={i} rotation={[0, 0, (i * Math.PI) / 4]}>
            <mesh position={[1.8, 0, 0]}>
              <boxGeometry args={[0.55, 0.025, 0.02]} />
              <meshBasicMaterial color={VIOLET} opacity={0.85} {...mat} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Glass */}
      <mesh>
        <circleGeometry args={[1.05, 48]} />
        <meshBasicMaterial color={BLUE} opacity={0.14} {...mat} />
      </mesh>
      <mesh>
        <ringGeometry args={[0.55, 0.58, 48]} />
        <meshBasicMaterial color={MAGENTA} opacity={0.6} {...mat} />
      </mesh>
      <mesh position={[-0.35, 0.4, 0.02]}>
        <circleGeometry args={[0.12, 24]} />
        <meshBasicMaterial color="#ffffff" opacity={0.85} {...mat} />
      </mesh>
      {/* Lens flare streak */}
      <mesh>
        <planeGeometry args={[5.4, 0.035]} />
        <meshBasicMaterial
          color={BLUE}
          opacity={0.55}
          blending={AdditiveBlending}
          {...mat}
        />
      </mesh>

      {/* Viewfinder crosshair */}
      {[0, 1, 2, 3].map((i) => (
        <group key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
          <mesh position={[3.65, 0, 0]}>
            <boxGeometry args={[0.4, 0.03, 0.02]} />
            <meshBasicMaterial color="#7be8ff" opacity={0.8} {...mat} />
          </mesh>
        </group>
      ))}

      {/* REC dot */}
      <mesh ref={dot} position={[0, 3.55, 0]}>
        <circleGeometry args={[0.1, 16]} />
        <meshBasicMaterial color={MAGENTA} {...mat} />
      </mesh>
    </group>
  );
}

// Two camera lenses, one on each side of the page.
export default function NeonRings({ light }) {
  return (
    <>
      <Lens side={-1} light={light} />
      <Lens side={1} light={light} />
    </>
  );
}
