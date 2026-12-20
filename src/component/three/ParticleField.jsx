import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { AdditiveBlending } from "three";
import { pointer } from "./store";

export default function ParticleField({ count = 200 }) {
  const ref = useRef(null);
  const viewport = useThree((s) => s.viewport);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * viewport.width * 1.3;
      arr[i * 3 + 1] = (Math.random() - 0.5) * viewport.height * 1.1;
      arr[i * 3 + 2] = -4 + Math.random() * 7;
    }
    return arr;
  }, [count, viewport.width, viewport.height]);

  useFrame((state) => {
    const p = ref.current;
    if (!p) return;
    const t = state.clock.elapsedTime;
    p.rotation.y = Math.sin(t * 0.1) * 0.15;
    p.position.y = Math.sin(t * 0.3) * 0.25;
    p.position.x = pointer.sx * 0.3;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        color="#ff7bea"
        size={0.05}
        sizeAttenuation
        transparent
        opacity={0.8}
        depthWrite={false}
        blending={AdditiveBlending}
        toneMapped={false}
        fog={false}
      />
    </points>
  );
}