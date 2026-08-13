import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function Penguin3D({ email, password }) {

  const leftWing = useRef();
  const rightWing = useRef();

  const head = useRef();

  const [gesture, setGesture] =
    useState("idle");

  useEffect(() => {

    if (password.length > 0) {

      setGesture("cover");

      return;
    }

    if (email.length > 0) {

      setGesture("curious");

      return;
    }

    const gestures = [
      "idle",
      "wave",
      "look",
      "happy"
    ];

    const timer =
      setInterval(() => {

        const random =
          gestures[
            Math.floor(
              Math.random() *
              gestures.length
            )
          ];

        setGesture(random);

      }, 4500);

    return () =>
      clearInterval(timer);

  }, [email, password]);

  useFrame((state) => {

    const time =
      state.clock.elapsedTime;

    if (head.current) {

      if (gesture === "curious") {

        head.current.rotation.y =
          Math.sin(time * 2) * 0.25;

        head.current.rotation.x =
          -0.08;

      }

      else {

        head.current.rotation.y =
          Math.sin(time * 0.5) * 0.08;

        head.current.rotation.x =
          0;
      }
    }

    if (rightWing.current) {

      if (gesture === "wave") {

        rightWing.current.rotation.z =
          -1.2 +
          Math.sin(time * 8) * 0.5;

      }

      else if (gesture === "cover") {

        rightWing.current.rotation.z =
          -0.8;

        rightWing.current.position.x =
          0.45;

        rightWing.current.position.y =
          1.4;

      }

      else {

        rightWing.current.rotation.z =
          -0.15;

        rightWing.current.position.x =
          0.9;

        rightWing.current.position.y =
          0.1;
      }
    }

    if (leftWing.current) {

      if (gesture === "cover") {

        leftWing.current.rotation.z =
          0.8;

        leftWing.current.position.x =
          -0.45;

        leftWing.current.position.y =
          1.4;

      }

      else {

        leftWing.current.rotation.z =
          0.15;

        leftWing.current.position.x =
          -0.9;

        leftWing.current.position.y =
          0.1;
      }
    }

  });

  const eyeClosed =
    gesture === "cover";

  return (

    <Float
      speed={1.2}
      rotationIntensity={0.08}
      floatIntensity={0.2}
    >

      <group
        position={[-1.2, -1.5, 1]}
        scale={1.35}
      >

        {/* BODY */}

        <mesh castShadow>

          <sphereGeometry
            args={[1, 64, 64]}
          />

          <meshStandardMaterial
            color="#101b23"
            roughness={0.8}
          />

        </mesh>

        {/* WHITE BELLY */}

        <mesh
          position={[0, -0.05, 0.85]}
          scale={[0.65, 0.85, 0.3]}
        >

          <sphereGeometry
            args={[1, 48, 48]}
          />

          <meshStandardMaterial
            color="#eefaff"
            roughness={0.65}
          />

        </mesh>

        {/* HEAD */}

        <group ref={head}>

          <mesh
            position={[0, 1.05, 0]}
            castShadow
          >

            <sphereGeometry
              args={[0.85, 64, 64]}
            />

            <meshStandardMaterial
              color="#101b23"
              roughness={0.75}
            />

          </mesh>

          {/* FACE */}

          <mesh
            position={[-0.32, 1.02, 0.72]}
            scale={[0.42, 0.55, 0.15]}
          >

            <sphereGeometry
              args={[1, 32, 32]}
            />

            <meshStandardMaterial
              color="#f6fbfd"
            />

          </mesh>

          <mesh
            position={[0.32, 1.02, 0.72]}
            scale={[0.42, 0.55, 0.15]}
          >

            <sphereGeometry
              args={[1, 32, 32]}
            />

            <meshStandardMaterial
              color="#f6fbfd"
            />

          </mesh>

          {/* LEFT EYE */}

          <mesh
            position={[-0.3, 1.22, 0.86]}
            scale={[
              0.09,
              eyeClosed ? 0.015 : 0.12,
              0.05
            ]}
          >

            <sphereGeometry
              args={[1, 32, 32]}
            />

            <meshStandardMaterial
              color="#05090c"
            />

          </mesh>

          {/* RIGHT EYE */}

          <mesh
            position={[0.3, 1.22, 0.86]}
            scale={[
              0.09,
              eyeClosed ? 0.015 : 0.12,
              0.05
            ]}
          >

            <sphereGeometry
              args={[1, 32, 32]}
            />

            <meshStandardMaterial
              color="#05090c"
            />

          </mesh>

          {/* BEAK */}

          <mesh
            position={[0, 0.98, 0.95]}
            rotation={[Math.PI / 2, 0, 0]}
          >

            <coneGeometry
              args={[0.18, 0.4, 32]}
            />

            <meshStandardMaterial
              color="#e99a27"
              roughness={0.5}
            />

          </mesh>

        </group>

        {/* LEFT WING */}

        <mesh
          ref={leftWing}
          position={[-0.9, 0.1, 0]}
          scale={[0.35, 0.9, 0.25]}
          rotation={[0, 0, 0.15]}
          castShadow
        >

          <sphereGeometry
            args={[1, 32, 32]}
          />

          <meshStandardMaterial
            color="#172630"
            roughness={0.8}
          />

        </mesh>

        {/* RIGHT WING */}

        <mesh
          ref={rightWing}
          position={[0.9, 0.1, 0]}
          scale={[0.35, 0.9, 0.25]}
          rotation={[0, 0, -0.15]}
          castShadow
        >

          <sphereGeometry
            args={[1, 32, 32]}
          />

          <meshStandardMaterial
            color="#172630"
            roughness={0.8}
          />

        </mesh>

        {/* FEET */}

        <mesh
          position={[-0.35, -1, 0.35]}
          scale={[0.5, 0.15, 0.7]}
          rotation={[0.1, 0, -0.1]}
        >

          <sphereGeometry
            args={[1, 32, 32]}
          />

          <meshStandardMaterial
            color="#e89a25"
          />

        </mesh>

        <mesh
          position={[0.35, -1, 0.35]}
          scale={[0.5, 0.15, 0.7]}
          rotation={[0.1, 0, 0.1]}
        >

          <sphereGeometry
            args={[1, 32, 32]}
          />

          <meshStandardMaterial
            color="#e89a25"
          />

        </mesh>

      </group>

    </Float>
  );
}

export default Penguin3D;