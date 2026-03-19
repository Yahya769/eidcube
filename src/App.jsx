import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import SceneLights   from "./components/scene/SceneLights";
import ExplodingCube from "./components/scene/ExplodingCube";
import Particles     from "./components/scene/Particles";
import EidText       from "./components/scene/EidText";
import GlowBox       from "./components/scene/GlowBox";
import ClickHint     from "./components/scene/ClickHint";

export default function App() {
  const [exploded, setExploded] = useState(false);

  return (
    <div id="canvas-container">
      <Canvas
        shadows
        camera={{ position: [0, 1, 5], fov: 70 }}
        style={{ width: "100%", height: "100%", display: "block" }}
        gl={{ alpha: true }}
      >
        <SceneLights />

        <ExplodingCube onExplode={() => setExploded(true)} />
        <ClickHint     visible={!exploded} />
        <Particles     trigger={exploded} />
        <EidText       show={exploded} />
        <GlowBox       show={exploded} />

        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}
