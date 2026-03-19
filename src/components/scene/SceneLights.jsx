export default function SceneLights() {
  return (
    <>
      <ambientLight intensity={2} />
      <pointLight position={[0, 0, 4]}   intensity={6}   color="#FFD700" />
      <pointLight position={[0, 0, -4]}  intensity={3}   color="#FFD700" />
      <pointLight position={[-3, 2, -2]} intensity={2}   color="#FFA500" />
      <directionalLight position={[5, 10, 7]} intensity={3} castShadow />
    </>
  );
}
