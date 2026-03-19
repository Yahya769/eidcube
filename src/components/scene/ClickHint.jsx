import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import { COLORS } from "../../constants/theme";

export default function ClickHint({ visible }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.material.opacity = visible
      ? 0.5 + 0.5 * Math.sin(state.clock.getElapsedTime() * 3)
      : 0;
  });

  return (
    <Text
      ref={ref}
      position={[0, -1.8, 0]}
      fontSize={0.25}
      color={COLORS.gold}
      anchorX="center"
      material-transparent
      material-opacity={1}
    >
      👆 Click the cube!
    </Text>
  );
}
