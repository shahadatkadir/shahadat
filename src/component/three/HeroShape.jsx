import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { pointer } from "./store";

// Slow rotating wireframe halo behind the hero photo. Fades out when you scroll away.
export default function HeroShape({ layoutRef }) {
  const ref = useRef(null);

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const L = layoutRef.current;
    g.visible = L.fade > 0.01;
    g.position.set(L.cx + pointer.sx * 0.25, L.cy + pointer.sy * 0.2, -1.5);
    g.scale.setScalar(Math.max(0.0001, L.photoR * 1.25 * L.fade));
    g.rotation.y += delta * 0.15;
    g.rotation.x += delta * 0.08;
  });

  return (
    <group ref={ref}>
      <mesh>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#8b2cff" wireframe transparent opacity={0.3} toneMapped={false} fog={false} />
      </mesh>
      <mesh scale={0.62}>
        <icosahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#ff2bd6" wireframe transparent opacity={0.22} toneMapped={false} fog={false} />
      </mesh>
    </group>
  );
}