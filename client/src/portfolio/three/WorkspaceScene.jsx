import { Suspense, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import CameraController from "./CameraController.jsx";
import Lighting from "./Lighting.jsx";
import OfficeEnvironment from "./OfficeEnvironment.jsx";

export default function WorkspaceScene({ onReady, onSelect, focusId, reducedMotion }) {
  const [mobile] = useState(() => window.matchMedia("(max-width: 700px)").matches);
  const controlsRef = useRef(null);

  return (
    <Canvas
      className="workspace-canvas"
      shadows={!mobile}
      dpr={mobile ? [1, 1.2] : [1, 1.5]}
      camera={{ position: [9.5, 6.7, 11.5], fov: 42, near: 0.1, far: 60 }}
      gl={{ antialias: !mobile, powerPreference: "low-power" }}
      onCreated={({ gl }) => {
        gl.setClearColor("#090d14");
        onReady();
      }}
      aria-label="Interactive 3D developer workspace"
    >
      <Suspense fallback={null}>
        <Lighting mobile={mobile} />
        <OfficeEnvironment onSelect={onSelect} />
        <CameraController controlsRef={controlsRef} focusId={focusId} reducedMotion={reducedMotion} />
        <OrbitControls
          ref={controlsRef}
          makeDefault
          target={[0, 1.4, -0.5]}
          enableDamping
          dampingFactor={0.08}
          enablePan={false}
          minDistance={5}
          maxDistance={18}
          minPolarAngle={0.45}
          maxPolarAngle={1.52}
          rotateSpeed={0.55}
          zoomSpeed={0.7}
        />
      </Suspense>
    </Canvas>
  );
}
