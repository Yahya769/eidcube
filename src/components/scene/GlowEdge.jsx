import { COLORS } from "../../constants/theme";

export default function GlowEdge({ position, size, color = COLORS.gold }) {
  return (
    <mesh position={position}>
      <planeGeometry args={size} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        transparent
        opacity={0.95}
      />
    </mesh>
  );
}
