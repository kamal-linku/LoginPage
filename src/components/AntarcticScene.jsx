import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  PerspectiveCamera
} from "@react-three/drei";

import Penguin3D from "./Penguin3D";
import SnowParticles from "./SnowParticles";
import Mountain from "./Mountain";

function AntarcticScene({ email, password }) {
  return (
    <div className="three-background">

      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true
        }}
      >

        <PerspectiveCamera
          makeDefault
          position={[0, 1.8, 9]}
          fov={45}
        />

        {/* Moon-like lighting */}
        <ambientLight intensity={0.45} />

        <directionalLight
          position={[5, 8, 5]}
          intensity={2}
          castShadow
        />

        <pointLight
          position={[-5, 3, 2]}
          intensity={1.2}
        />

        {/* Environment */}
        <color attach="background" args={["#061827"]} />

        <fog
          attach="fog"
          args={["#0b2b42", 8, 25]}
        />

        {/* Mountains */}
        <Mountain
          position={[-5, -1, -3]}
          scale={[4, 3, 2]}
        />

        <Mountain
          position={[0, -1, -4]}
          scale={[5, 4, 2]}
        />

        <Mountain
          position={[5, -1, -3]}
          scale={[4, 3, 2]}
        />

        {/* Snow */}
        <SnowParticles count={1800} />

        {/* Penguin */}
        <Penguin3D
          email={email}
          password={password}
        />

        {/* Ground */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -2.2, 0]}
          receiveShadow
        >
          <planeGeometry args={[40, 40]} />

          <meshStandardMaterial
            color="#dff7ff"
            roughness={0.3}
            metalness={0.05}
          />
        </mesh>

        <Environment preset="night" />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
        />

      </Canvas>

    </div>
  );
}

export default AntarcticScene;