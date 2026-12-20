import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BufferGeometry, DoubleSide, Float32BufferAttribute, Object3D } from "three";
import { ease, scene } from "./store";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// Shows / scales an act in and out based on its scroll weight.
function useAct(index) {
  const ref = useRef(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const e = ease(scene.w[index]);
    g.visible = e > 0.01;
    g.scale.setScalar(Math.max(e, 0.0001));
  });
  return ref;
}

function useLayout() {
  const viewport = useThree((s) => s.viewport);
  return {
    vw: viewport.width,
    vh: viewport.height,
    side: viewport.width * 0.4,
    k: clamp(viewport.width / 12, 0.5, 1),
  };
}

/* ---------- 1. About: wireframe knot + orbiting crystal ---------- */
function AboutAct() {
  const act = useAct(1);
  const knot = useRef(null);
  const orb = useRef(null);
  const { side, k } = useLayout();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (knot.current) {
      knot.current.rotation.x = t * 0.25 + scene.p * 5;
      knot.current.rotation.y = t * 0.35;
    }
    if (orb.current) {
      orb.current.position.set(Math.cos(t * 0.9) * 2.4, Math.sin(t * 0.9) * 1.3, Math.sin(t * 0.9) * 1.5);
      orb.current.rotation.y += delta * 1.2;
    }
  });

  return (
    <group ref={act} position={[side, 0.2, -2]}>
      <group scale={k}>
        <mesh ref={knot}>
          <torusKnotGeometry args={[1.3, 0.34, 160, 18]} />
          <meshBasicMaterial color="#ff2bd6" wireframe transparent opacity={0.32} toneMapped={false} />
        </mesh>
        <mesh ref={orb}>
          <octahedronGeometry args={[0.35]} />
          <meshBasicMaterial color="#2d6bff" transparent opacity={0.9} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/* ---------- 2. Skills: atom with three orbits ---------- */
function SkillsAct() {
  const act = useAct(2);
  const rings = useRef([]);
  const dots = useRef([]);
  const { side, k } = useLayout();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    for (let i = 0; i < 3; i++) {
      const r = rings.current[i];
      const d = dots.current[i];
      if (r) r.rotation.y += delta * 0.15 * (i + 1);
      if (d) {
        const R = 1.8 + i * 0.35;
        const a = t * (0.6 + i * 0.25) + i * 2;
        d.position.set(Math.cos(a) * R, Math.sin(a) * R, 0);
      }
    }
  });

  const colors = ["#8b2cff", "#ff2bd6", "#2d6bff"];
  return (
    <group ref={act} position={[-side, 0, -2]}>
      <group scale={k}>
        <mesh>
          <icosahedronGeometry args={[0.7, 1]} />
          <meshBasicMaterial color="#8b2cff" wireframe transparent opacity={0.5} toneMapped={false} />
        </mesh>
        {colors.map((c, i) => (
          <group key={c} ref={(el) => (rings.current[i] = el)} rotation={[i * 1.05, i * 0.6, 0]}>
            <mesh>
              <torusGeometry args={[1.8 + i * 0.35, 0.012, 8, 120]} />
              <meshBasicMaterial color={c} transparent opacity={0.55} toneMapped={false} />
            </mesh>
            <mesh ref={(el) => (dots.current[i] = el)}>
              <sphereGeometry args={[0.1, 12, 12]} />
              <meshBasicMaterial color={c} toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/* ---------- 3. CSS Lab: drifting wireframe cubes ---------- */
function CssLabAct({ light }) {
  const act = useAct(3);
  const mesh = useRef(null);
  const dummy = useMemo(() => new Object3D(), []);
  const { side, k } = useLayout();
  const COUNT = light ? 16 : 36;

  const seeds = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => {
        const rows = Math.ceil(COUNT / 6);
        return {
          x: ((i % 6) - 2.5) * 1.1 + (Math.random() - 0.5) * 0.4,
          y: (Math.floor(i / 6) - (rows - 1) / 2) * 1.1 + (Math.random() - 0.5) * 0.4,
          z: (Math.random() - 0.5) * 2,
          s: 0.25 + Math.random() * 0.3,
          r: Math.random() * 6,
          sp: 0.3 + Math.random() * 0.7,
        };
      }),
    [COUNT]
  );

  useFrame((state) => {
    const m = mesh.current;
    if (!m) return;
    const t = state.clock.elapsedTime;
    seeds.forEach((s, i) => {
      dummy.position.set(s.x, s.y + Math.sin(t * s.sp + s.r) * 0.25, s.z);
      dummy.rotation.set(t * s.sp * 0.6 + s.r, t * s.sp * 0.8, 0);
      dummy.scale.setScalar(s.s);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={act} position={[side, 0, -2.5]}>
      <group scale={k}>
        <instancedMesh ref={mesh} args={[null, null, COUNT]} frustumCulled={false}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#8b2cff" wireframe transparent opacity={0.45} toneMapped={false} />
        </instancedMesh>
      </group>
    </group>
  );
}

/* ---------- 4. Projects: hex warp tunnel ---------- */
function ProjectsAct({ light }) {
  const act = useAct(4);
  const meshes = useRef([]);
  const N = light ? 8 : 14;
  const SPAN = 36;
  const zs = useRef(Array.from({ length: N }, (_, i) => -30 + i * (SPAN / N)));

  useFrame((_, delta) => {
    for (let i = 0; i < N; i++) {
      const m = meshes.current[i];
      if (!m) continue;
      let z = zs.current[i] + delta * 3;
      if (z > 6) z -= SPAN;
      zs.current[i] = z;
      m.position.z = z;
      m.rotation.z += delta * 0.1 * (i % 2 ? 1 : -1);
      m.material.opacity = 0.38 * clamp((z + 30) / 10, 0, 1) * clamp((6 - z) / 3, 0, 1);
    }
  });

  return (
    <group ref={act}>
      {Array.from({ length: N }, (_, i) => (
        <mesh key={i} ref={(el) => (meshes.current[i] = el)}>
          <torusGeometry args={[6, 0.025, 6, 6]} />
          <meshBasicMaterial
            color={i % 2 ? "#2d6bff" : "#ff2bd6"}
            transparent
            opacity={0}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- 5. Education: double helix ---------- */
function EducationAct({ light }) {
  const act = useAct(5);
  const a = useRef(null);
  const b = useRef(null);
  const dummy = useMemo(() => new Object3D(), []);
  const { side, k } = useLayout();
  const N = light ? 12 : 22;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    for (let i = 0; i < N; i++) {
      const y = (i - (N - 1) / 2) * 0.34;
      const ang = i * 0.55 + t * 0.7 + scene.p * 8;
      [a.current, b.current].forEach((m, strand) => {
        if (!m) return;
        const phase = ang + strand * Math.PI;
        dummy.position.set(Math.cos(phase) * 1.1, y, Math.sin(phase) * 1.1);
        dummy.scale.setScalar(0.09 + (Math.sin(phase) + 1) * 0.03);
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
      });
    }
    if (a.current) a.current.instanceMatrix.needsUpdate = true;
    if (b.current) b.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={act} position={[-side, 0, -2]}>
      <group scale={k}>
        <instancedMesh ref={a} args={[null, null, N]} frustumCulled={false}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial color="#8b2cff" transparent opacity={0.85} toneMapped={false} />
        </instancedMesh>
        <instancedMesh ref={b} args={[null, null, N]} frustumCulled={false}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial color="#2d6bff" transparent opacity={0.85} toneMapped={false} />
        </instancedMesh>
      </group>
    </group>
  );
}

/* ---------- 6. Contact: rocket + paper plane + gem ---------- */
/* ---------- 6. Contact: rocket + paper plane + gem (kept in the side margins) ---------- */
function place(obj, fn, u) {
  const [x, y] = fn(u);
  const [x2, y2] = fn(u + 0.02);
  obj.position.set(x, y, obj.position.z);
  obj.rotation.z = Math.atan2(y2 - y, x2 - x) - Math.PI / 2;
}

function ContactAct() {
  const act = useAct(6);
  const { vw, vh, k } = useLayout();

  // Flyers stay in the left/right margins so they never cross the form or the text
  const edge = vw * 0.41;
  const rocketPath = (u) => [edge + Math.sin(u * 0.6) * vw * 0.03, Math.sin(u) * vh * 0.4];
  const planePath = (u) => [
    -edge + Math.cos(u * 0.5) * vw * 0.03,
    vh * 0.12 + Math.sin(u * 0.8 + 1.5) * vh * 0.22,
  ];

  const rocket = useRef(null);
  const flame = useRef(null);
  const trail = useRef([]);
  const plane = useRef(null);
  const gem = useRef(null);

  const planeGeo = useMemo(() => {
    const g = new BufferGeometry();
    const v = [0, 1, 0, -0.6, -0.6, 0.05, 0, -0.35, -0.2, 0, 1, 0, 0, -0.35, -0.2, 0.6, -0.6, 0.05];
    g.setAttribute("position", new Float32BufferAttribute(v, 3));
    g.computeVertexNormals();
    return g;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (rocket.current) place(rocket.current, rocketPath, t * 0.35);
    if (flame.current) flame.current.scale.set(1, 0.8 + Math.sin(t * 30) * 0.25, 1);
    trail.current.forEach((m, j) => {
      if (!m) return;
      const [x, y] = rocketPath(t * 0.35 - (j + 1) * 0.055);
      m.position.set(x, y, -1);
      const f = 1 - (j + 1) / (trail.current.length + 1);
      m.scale.setScalar(0.4 + f);
      m.material.opacity = 0.55 * f;
    });

    if (plane.current) {
      place(plane.current, planePath, t * 0.4);
      plane.current.rotation.y = Math.sin(t * 1.2) * 0.5;
    }

    if (gem.current) {
      gem.current.rotation.y = t * 0.7;
      gem.current.position.y = Math.sin(t * 1.1) * 0.25;
    }
  });

  return (
    <group ref={act}>
      {/* Trail */}
      {Array.from({ length: 12 }, (_, j) => (
        <mesh key={j} ref={(el) => (trail.current[j] = el)}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshBasicMaterial color="#ff7bea" transparent opacity={0.4} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}

      {/* Rocket (nose points +Y) */}
      <group ref={rocket} position={[0, 0, -1]} scale={k}>
        <mesh>
          <cylinderGeometry args={[0.16, 0.2, 0.9, 16]} />
          <meshStandardMaterial color="#f4eeff" metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.62, 0]}>
          <coneGeometry args={[0.16, 0.38, 16]} />
          <meshStandardMaterial color="#ff2bd6" emissive="#ff2bd6" emissiveIntensity={0.6} />
        </mesh>
        <mesh position={[0, 0.12, 0.17]}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshBasicMaterial color="#2d6bff" toneMapped={false} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[0, (i * Math.PI * 2) / 3, 0]}>
            <mesh position={[0.2, -0.32, 0]}>
              <boxGeometry args={[0.2, 0.3, 0.04]} />
              <meshStandardMaterial color="#8b2cff" emissive="#8b2cff" emissiveIntensity={0.5} />
            </mesh>
          </group>
        ))}
        <mesh ref={flame} position={[0, -0.72, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.13, 0.5, 12]} />
          <meshBasicMaterial color="#ffb347" toneMapped={false} />
        </mesh>
      </group>

      {/* Paper plane */}
      <group ref={plane} position={[0, 0, -2]} scale={k * 0.9}>
        <mesh geometry={planeGeo}>
          <meshStandardMaterial
            color="#d9ccff"
            emissive="#8b2cff"
            emissiveIntensity={0.35}
            side={DoubleSide}
            flatShading
          />
        </mesh>
      </group>

      {/* Gem (bottom-left margin) */}
      <group position={[-vw * 0.44, -vh * 0.32, -1.5]} scale={k}>
        <group ref={gem}>
          <mesh scale={[1, 1.4, 1]}>
            <octahedronGeometry args={[0.7]} />
            <meshStandardMaterial
              color="#ff2bd6"
              emissive="#ff2bd6"
              emissiveIntensity={0.45}
              metalness={0.8}
              roughness={0.15}
              flatShading
            />
          </mesh>
          <mesh scale={[1.03, 1.45, 1.03]}>
            <octahedronGeometry args={[0.7]} />
            <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.45} toneMapped={false} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export default function Acts({ light }) {
  return (
    <>
      <AboutAct />
      <SkillsAct />
      <CssLabAct light={light} />
      <ProjectsAct light={light} />
      <EducationAct light={light} />
      <ContactAct />
    </>
  );
}