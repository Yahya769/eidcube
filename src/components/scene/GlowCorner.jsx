import { COLORS } from "../../constants/theme";

export default function GlowCorner({ position }) {
  return (
    <mesh position={position}>
      <planeGeometry args={[0.22, 0.22]} />
      <meshStandardMaterial
        color={COLORS.orange}
        emissive={COLORS.orange}
        emissiveIntensity={3}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}
