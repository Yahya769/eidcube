import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { COLORS } from "../../constants/theme";

export default function Particles({ trigger }) {
  const ref   = useRef();
  const COUNT = 500;

  const { positions, velocities } = useMemo(() => {
    const p = new Float32Array(COUNT * 3);
    const v = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      p[i * 3] = p[i * 3 + 1] = p[i * 3 + 2] = 0;
      v[i * 3]     = (Math.random() - 0.5) * 0.15;
      v[i * 3 + 1] = (Math.random() - 0.2) * 0.2;
      v[i * 3 + 2] = (Math.random() - 0.5) * 0.15;
    }
    return { positions: p, velocities: v };
  }, []);

  useFrame(() => {
    if (!trigger || !ref.current) return;
    const pos = ref.current.geometry.attributes.position.array;
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3]     += velocities[i * 3];
      pos[i * 3 + 1] += velocities[i * 3 + 1];
      pos[i * 3 + 2] += velocities[i * 3 + 2];
      velocities[i * 3 + 1] -= 0.002;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={COUNT}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color={COLORS.gold} size={0.08} transparent opacity={0.9} />
    </points>
  );
}
