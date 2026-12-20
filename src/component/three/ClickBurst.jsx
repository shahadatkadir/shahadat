import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { emitBurst, screenToWorld } from "./store";

// Click anywhere: hero blocks fly apart (via the event bus) + a shockwave ring.
export default function ClickBurst() {
  const gl = useThree((s) => s.gl);
  const get = useThree((s) => s.get);
  const meshes = useRef([]);
  const waves = useRef([{ t: 9 }, { t: 9 }, { t: 9 }]);
  const next = useRef(0);

  useEffect(() => {
    const onClick = (e) => {
      const rect = gl.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const { x, y } = screenToWorld(e.clientX, e.clientY, get().camera, rect);
      emitBurst({ x, y });
      waves.current[next.current++ % 3] = { t: 0, x, y };
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, [gl, get]);

  useFrame((_, delta) => {
    waves.current.forEach((w, i) => {
      const m = meshes.current[i];
      if (!m) return;
      if (w.t >= 1) {
        m.visible = false;
        return;
      }
      w.t += delta * 1.2;
      m.visible = true;
      m.position.set(w.x, w.y, 1);
      m.scale.setScalar(0.3 + w.t * 8);
      m.material.opacity = Math.max(0, 1 - w.t) * 0.9;
    });
  });

  return (
    <>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(el) => (meshes.current[i] = el)} visible={false}>
          <ringGeometry args={[0.92, 1, 64]} />
          <meshBasicMaterial
            color={i % 2 ? "#2d6bff" : "#ff2bd6"}
            transparent
            depthWrite={false}
            toneMapped={false}
            fog={false}
          />
        </mesh>
      ))}
    </>
  );
}