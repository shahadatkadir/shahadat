import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { ease, scene } from "./store";

// Perspective grid floor: bright on the hero, dim elsewhere.
export default function GridFloor() {
  const ref = useRef(null);
  const height = useThree((s) => s.viewport.height);

  useEffect(() => {
    const m = ref.current?.material;
    if (m) {
      m.transparent = true;
      m.depthWrite = false;
    }
  }, []);

  useFrame((state) => {
    const g = ref.current;
    if (!g) return;
    g.position.z = (state.clock.elapsedTime * 0.6) % 1;
    g.material.opacity = 0.1 + 0.2 * ease(scene.w[0]);
  });

  return (
    <gridHelper
      ref={ref}
      args={[90, 90, "#ff2bd6", "#8b2cff"]}
      position={[0, -height * 0.58, 0]}
    />
  );
}