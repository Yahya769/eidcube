import { useFrame } from "@react-three/fiber";

export function usePulseEmissive(
  ref,
  { enabled = true, speed = 3, base = 1.5, amplitude = 1 } = {}
) {
  useFrame((state) => {
    if (!ref.current || !enabled) return;
    const intensity =
      base + Math.sin(state.clock.getElapsedTime() * speed) * amplitude;
    ref.current.children?.forEach((child) => {
      if (child.material) child.material.emissiveIntensity = intensity;
    });
  });
}
