import { useFrame } from "@react-three/fiber";

export function useFloatAnimation(
  ref,
  { enabled = true, speed = 1.5, amplitude = 0.08, baseY = 0.5 } = {}
) {
  useFrame((state) => {
    if (!ref.current || !enabled) return;
    ref.current.position.y =
      baseY + Math.sin(state.clock.getElapsedTime() * speed) * amplitude;
  });
}
