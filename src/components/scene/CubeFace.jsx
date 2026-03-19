import * as THREE from "three";

export default function CubeFace({ position, rotation, color }) {
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={[1.5, 1.5]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.8}
        metalness={0.9}
        roughness={0.2}
        side={THREE.DoubleSide}
        transparent
        opacity={1}
      />
    </mesh>
  );
}
