import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { COLORS } from "../../constants/theme";
import * as THREE from "three";

export default function ExplodingCube({ onExplode }) {
  const groupRef = useRef();
  const [exploded, setExploded] = useState(false);

  // Each face: direction it flies off when exploding
  const FACE_DATA = [
    { pos: [0,      0,  0.76], rot: [0, 0, 0],           vel: [0,  0,  1] },
    { pos: [0,      0, -0.76], rot: [0, Math.PI, 0],      vel: [0,  0, -1] },
    { pos: [0.76,   0,  0],    rot: [0, Math.PI / 2, 0],  vel: [1,  0,  0] },
    { pos: [-0.76,  0,  0],    rot: [0, -Math.PI / 2, 0], vel: [-1, 0,  0] },
    { pos: [0,  0.76,  0],     rot: [-Math.PI / 2, 0, 0], vel: [0,  1,  0] },
    { pos: [0, -0.76,  0],     rot: [Math.PI / 2, 0, 0],  vel: [0, -1,  0] },
  ];

  const FACE_COLORS = [
    COLORS.gold,   COLORS.orange,
    COLORS.gold,   COLORS.orange,
    COLORS.gold,   COLORS.orange,
  ];

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    if (!exploded) {
      groupRef.current.position.y  = Math.sin(t * 2) * 0.2;
      groupRef.current.rotation.y += 0.012;
      groupRef.current.rotation.x += 0.005;
    } else {
      groupRef.current.children.forEach((face, i) => {
        const { vel } = FACE_DATA[i] || {};
        if (!vel) return;
        face.position.x += vel[0] * 0.04;
        face.position.y += vel[1] * 0.04;
        face.position.z += vel[2] * 0.04;
        face.rotation.x += 0.05;
        face.rotation.y += 0.05;
        if (face.material) {
          face.material.opacity = Math.max(0, face.material.opacity - 0.012);
        }
      });
    }
  });

  const handleClick = () => {
    if (!exploded) {
      setExploded(true);
      onExplode();
    }
  };

  return (
    <group ref={groupRef} onClick={handleClick}>
      {FACE_DATA.map((f, i) => (
        <mesh key={i} position={f.pos} rotation={f.rot}>
          <planeGeometry args={[1.5, 1.5]} />
          <meshStandardMaterial
            color={FACE_COLORS[i]}
            emissive={FACE_COLORS[i]}
            emissiveIntensity={1.2}
            metalness={0.9}
            roughness={0.1}
            side={THREE.DoubleSide}
            transparent
            opacity={1}
          />
        </mesh>
      ))}
    </group>
  );
}
