import { useEffect, useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import { BackSide, CanvasTexture, SRGBColorSpace } from "three";

// Draws the label onto a canvas texture (no font files or network needed).
function makeLabelTexture(label) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const fontSize = label.length > 4 ? 96 : 140;
  ctx.font = `700 ${fontSize}px "JetBrains Mono", ui-monospace, Consolas, monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(255,255,255,0.9)";
  ctx.shadowBlur = 28;
  ctx.fillStyle = "#ffffff";
  ctx.fillText(label, size / 2, size / 2);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export default function TechBlock({ label, color }) {
  const texture = useMemo(() => makeLabelTexture(label), [label]);
  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <group>
      {/* Solid glowing block */}
      <RoundedBox args={[1.5, 1.5, 0.4]} radius={0.16} smoothness={4}>
        <meshStandardMaterial
          color="#10082e"
          emissive={color}
          emissiveIntensity={0.3}
          metalness={0.6}
          roughness={0.3}
        />
      </RoundedBox>
      {/* Cheap glow shell */}
      <RoundedBox args={[1.5, 1.5, 0.4]} radius={0.16} smoothness={4} scale={1.1}>
        <meshBasicMaterial
          color={color}
          side={BackSide}
          transparent
          opacity={0.25}
          depthWrite={false}
          toneMapped={false}
        />
      </RoundedBox>
      {/* Label */}
      <mesh position={[0, 0, 0.21]}>
        <planeGeometry args={[1.4, 1.4]} />
        <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}