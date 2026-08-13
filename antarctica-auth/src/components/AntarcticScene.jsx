import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  PerspectiveCamera,
  Stars,
} from "@react-three/drei";

import { useRef } from "react";

import SnowParticles from "./SnowParticles";
import Penguin3D from "./Penguin3D";
import Mountain from "./Mountain";


function Wind() {

  const group = useRef();

  useFrame((state, delta) => {

    if (!group.current) return;

    group.current.position.x -= delta * 0.35;

    if (group.current.position.x < -8) {
      group.current.position.x = 8;
    }

  });

  return (
    <group ref={group}>

      {Array.from({
        length: 18,
      }).map((_, i) => (

        <mesh
          key={i}
          position={[
            (i % 6) * 3 - 8,
            1 + (i % 4) * 0.7,
            -1,
          ]}
          rotation={[
            0,
            0,
            -0.12,
          ]}
        >

          <boxGeometry
            args={[
              2.5,
              0.008,
              0.008,
            ]}
          />

          <meshBasicMaterial
            transparent
            opacity={0.25}
          />

        </mesh>

      ))}

    </group>
  );
}


function Ground() {

  return (
    <mesh
      rotation={[
        -Math.PI / 2,
        0,
        0,
      ]}
      position={[0, -1.8, 0]}
    >

      <planeGeometry
        args={[100, 100]}
      />

      <meshStandardMaterial
        color="#dbeaf0"
        roughness={1}
      />

    </mesh>
  );
}


function Scene({
  username,
  email,
  password,
}) {

  return (
    <>

      <color
        attach="background"
        args={["#061421"]}
      />

      <fog
        attach="fog"
        args={[
          "#071923",
          8,
          30,
        ]}
      />

      <ambientLight
        intensity={1.2}
      />

      <directionalLight
        position={[
          -5,
          10,
          5,
        ]}
        intensity={2}
      />

      <pointLight
        position={[
          4,
          3,
          3,
        ]}
        intensity={3}
        distance={15}
      />

      <Stars
        radius={80}
        depth={30}
        count={1800}
        factor={2}
        saturation={0}
        fade
      />

      <Ground />

      <Mountain
        position={[-7, -1.5, -4]}
        scale={[3, 3, 3]}
      />

      <Mountain
        position={[-2, -1.5, -6]}
        scale={[4, 4.5, 4]}
      />

      <Mountain
        position={[5, -1.5, -7]}
        scale={[5, 5, 5]}
      />

      <Mountain
        position={[10, -1.5, -5]}
        scale={[3, 3.5, 3]}
      />

      <SnowParticles />

      <Wind />

     <Penguin3D
  username={username}
  email={email}
  password={password}
/>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
      />

    </>
  );
}


function AntarcticScene({
  username,
  email,
  password,
}) {

  return (
    <div className="three-scene">

      <Canvas
        dpr={[1, 2]}
        gl={{
          antialias: true,
        }}
      >

        <PerspectiveCamera
          makeDefault
          position={[
            0,
            1,
            12,
          ]}
          fov={45}
        />

        <Scene
          email={email}
          password={password}
        />

      </Canvas>

    </div>
  );
}

export default AntarcticScene;