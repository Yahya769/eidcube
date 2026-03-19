import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";
import { COLORS } from "../../constants/theme";

export default function EidText({ show }) {
  const groupRef   = useRef();
  const englishRef = useRef();
  const urduRef    = useRef();
  const scaleRef   = useRef(0.01);

  useFrame((state) => {
    if (!show) return;
    const t = state.clock.getElapsedTime();

    scaleRef.current = THREE.MathUtils.lerp(scaleRef.current, 1, 0.035);

    [englishRef, urduRef].forEach((r) => {
      if (!r.current) return;
      r.current.scale.setScalar(scaleRef.current);
      r.current.material.opacity = THREE.MathUtils.lerp(
        r.current.material.opacity, 1, 0.04
      );
    });

    if (groupRef.current) {
      groupRef.current.position.y = 0.3 + Math.sin(t * 1.2) * 0.06;
    }
  });

  if (!show) return null;

  return (
    <group ref={groupRef} position={[0, 0.3, 0]}>
      {/* English */}
      <Text
        ref={englishRef}
        position={[0, 0.42, 0]}
        fontSize={0.9}
        color={COLORS.gold}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.018}
        outlineColor={COLORS.darkGold}
        outlineBlur={0.04}
        letterSpacing={0.08}
        scale={[0.01, 0.01, 0.01]}
        material-transparent
        material-opacity={0}
      >
        Eid Mubarak
      </Text>

      {/* Arabic */}
      <Text
        ref={urduRef}
        position={[0, -0.38, 0]}
        fontSize={0.62}
        color="#e8c97a"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.018}
        outlineColor={COLORS.darkGold}
        outlineBlur={0.04}
        scale={[0.01, 0.01, 0.01]}
        material-transparent
        material-opacity={0}
      >
        عيد مبارك
      </Text>
    </group>
  );
}
