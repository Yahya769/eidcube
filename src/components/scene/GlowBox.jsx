import { useRef } from "react";
import { useFloatAnimation } from "../../hooks/useFloatAnimation";
import { usePulseEmissive }  from "../../hooks/usePulseEmissive";
import GlowEdge   from "./GlowEdge";
import GlowCorner from "./GlowCorner";
import { BOX, COLORS } from "../../constants/theme";

const { W, H, T, Z } = BOX;

const EDGES = [
  { position: [0,       H / 2, Z], size: [W, T] },
  { position: [0,      -H / 2, Z], size: [W, T] },
  { position: [-W / 2,  0,     Z], size: [T, H] },
  { position: [ W / 2,  0,     Z], size: [T, H] },
];

const CORNERS = [
  [-W / 2,  H / 2, Z],
  [ W / 2,  H / 2, Z],
  [-W / 2, -H / 2, Z],
  [ W / 2, -H / 2, Z],
];

export default function GlowBox({ show }) {
  const groupRef = useRef();
  useFloatAnimation(groupRef, { enabled: show });
  usePulseEmissive(groupRef,  { enabled: show });

  if (!show) return null;

  return (
    <group ref={groupRef} position={[0, 0.5, 0]}>
      {EDGES.map((edge, i) => (
        <GlowEdge
          key={i}
          position={edge.position}
          size={edge.size}
          color={COLORS.gold}
        />
      ))}
      {CORNERS.map((pos, i) => (
        <GlowCorner key={i} position={pos} />
      ))}
    </group>
  );
}
