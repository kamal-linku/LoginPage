import {
  useEffect,
  useRef,
  useState,
} from "react";

import { useFrame } from "@react-three/fiber";


function Penguin3D({
  username,
  email,
  password,
}) {

  const penguin = useRef();

  const leftWing = useRef();
  const rightWing = useRef();

  const leftHand = useRef();
  const rightHand = useRef();

  const [behavior, setBehavior] =
    useState("idle");

  const [blink, setBlink] =
    useState(false);

  const hasUsername =
    username?.length > 0;

  const hasEmail =
    email?.length > 0;

  const hasPassword =
    password?.length > 0;


  /*
  ========================================
  AUTOMATIC BLINKING
  ========================================
  */

  useEffect(() => {

    if (hasPassword) return;

    const blinkTimer =
      setInterval(() => {

        setBlink(true);

        setTimeout(() => {
          setBlink(false);
        }, 150);

      }, 3500 + Math.random() * 2500);

    return () =>
      clearInterval(blinkTimer);

  }, [hasPassword]);


  /*
  ========================================
  RANDOM CUTE BEHAVIORS
  ========================================
  */

  useEffect(() => {

    const timer =
      setInterval(() => {

        if (
          !hasUsername &&
          !hasPassword
        ) {

          const behaviors = [
            "idle",
            "look",
            "tilt",
            "dance",
          ];

          const next =
            behaviors[
              Math.floor(
                Math.random() *
                behaviors.length
              )
            ];

          setBehavior(next);
        }

      }, 5000);

    return () =>
      clearInterval(timer);

  }, [
    hasUsername,
    hasPassword,
  ]);


  /*
  ========================================
  MAIN ANIMATION LOOP
  ========================================
  */

  useFrame((state) => {

    if (!penguin.current)
      return;

    const time =
      state.clock.elapsedTime;


    /*
    ========================================
    PASSWORD MODE
    ========================================
    */

    if (hasPassword) {

      /*
      Shy body movement
      */

      penguin.current.rotation.z =
        Math.sin(time * 3) *
        0.04;

      penguin.current.position.y =
        -0.25 +
        Math.sin(time * 4) *
        0.025;


      /*
      Slowly raise hands
      */

      if (leftHand.current) {

        leftHand.current.position.y =
          0.12 +
          Math.min(
            0.7,
            (time % 2) * 0.7
          );

      }

      if (rightHand.current) {

        rightHand.current.position.y =
          0.12 +
          Math.min(
            0.7,
            (time % 2) * 0.7
          );

      }


      /*
      Flippers cover eyes
      */

      if (leftHand.current) {

        leftHand.current.rotation.z =
          -0.8;

      }

      if (rightHand.current) {

        rightHand.current.rotation.z =
          0.8;

      }

      return;
    }


    /*
    ========================================
    USERNAME / CURIOUS MODE
    ========================================
    */

    if (hasUsername) {

      /*
      Curious head/body movement
      */

      penguin.current.rotation.y =
        Math.sin(time * 2.3) *
        0.15;

      penguin.current.rotation.z =
        Math.sin(time * 3) *
        0.08;


      /*
      Cute dancing
      */

      penguin.current.position.y =
        -0.25 +
        Math.abs(
          Math.sin(time * 4)
        ) *
        0.12;


      /*
      Dance wings
      */

      if (leftWing.current) {

        leftWing.current.rotation.z =
          -0.35 +
          Math.sin(time * 5) *
          0.35;

      }

      if (rightWing.current) {

        rightWing.current.rotation.z =
          0.35 -
          Math.sin(time * 5) *
          0.35;

      }

      return;
    }


    /*
    ========================================
    NORMAL IDLE
    ========================================
    */

    penguin.current.position.y =
      -0.25 +
      Math.sin(time * 1.8) *
      0.025;


    /*
    Breathing
    */

    const breathing =
      1 +
      Math.sin(time * 1.8) *
      0.015;

    penguin.current.scale.y =
      breathing;


    /*
    Reset rotation
    */

    penguin.current.rotation.y =
      Math.sin(time * 0.6) *
      0.035;

    penguin.current.rotation.z =
      Math.sin(time * 0.9) *
      0.025;


    /*
    Random behavior
    */

    if (behavior === "tilt") {

      penguin.current.rotation.z =
        Math.sin(time * 1.5) *
        0.12;

    }


    if (behavior === "look") {

      penguin.current.rotation.y =
        Math.sin(time * 1.4) *
        0.2;

    }


    if (behavior === "dance") {

      penguin.current.position.y =
        -0.25 +
        Math.abs(
          Math.sin(time * 3)
        ) *
        0.08;

    }


    /*
    Wings return to normal
    */

    if (leftWing.current) {

      leftWing.current.rotation.z =
        0.2;

    }

    if (rightWing.current) {

      rightWing.current.rotation.z =
        -0.2;

    }

  });


  return (

    <group
      ref={penguin}
      position={[
        0,
        -0.25,
        3,
      ]}
      scale={[
        1.35,
        1.35,
        1.35,
      ]}
    >


      {/* =================================
          LOWER BODY
      ================================= */}

      <mesh
        position={[
          0,
          -0.65,
          0,
        ]}
        scale={[
          0.72,
          1.05,
          0.55,
        ]}
      >

        <sphereGeometry
          args={[
            1,
            48,
            48,
          ]}
        />

        <meshStandardMaterial
          color="#171b1d"
          roughness={0.95}
        />

      </mesh>


      {/* =================================
          WHITE BELLY
      ================================= */}

      <mesh
        position={[
          0,
          -0.68,
          0.48,
        ]}
        scale={[
          0.52,
          0.82,
          0.17,
        ]}
      >

        <sphereGeometry
          args={[
            1,
            48,
            48,
          ]}
        />

        <meshStandardMaterial
          color="#e7eeee"
          roughness={0.9}
        />

      </mesh>


      {/* =================================
          NECK
      ================================= */}

      <mesh
        position={[
          0,
          0.02,
          0,
        ]}
        scale={[
          0.52,
          0.45,
          0.46,
        ]}
      >

        <sphereGeometry
          args={[
            1,
            48,
            48,
          ]}
        />

        <meshStandardMaterial
          color="#111517"
          roughness={0.95}
        />

      </mesh>


      {/* =================================
          HEAD
      ================================= */}

      <mesh
        position={[
          0,
          0.42,
          0,
        ]}
        scale={[
          0.56,
          0.62,
          0.53,
        ]}
      >

        <sphereGeometry
          args={[
            1,
            64,
            64,
          ]}
        />

        <meshStandardMaterial
          color="#14191b"
          roughness={0.95}
        />

      </mesh>


      {/* =================================
          WHITE FACE PATCH
      ================================= */}

      <mesh
        position={[
          0,
          0.39,
          0.43,
        ]}
        scale={[
          0.44,
          0.48,
          0.12,
        ]}
      >

        <sphereGeometry
          args={[
            1,
            48,
            48,
          ]}
        />

        <meshStandardMaterial
          color="#f1f4f3"
          roughness={0.85}
        />

      </mesh>


      {/* =================================
          LEFT EYE
      ================================= */}

      <mesh
        position={[
          -0.19,
          0.49,
          0.53,
        ]}
        scale={[
          0.07,
          blink ? 0.015 : 0.08,
          0.05,
        ]}
      >

        <sphereGeometry
          args={[
            1,
            24,
            24,
          ]}
        />

        <meshStandardMaterial
          color="#050708"
          roughness={0.15}
        />

      </mesh>


      {/* =================================
          RIGHT EYE
      ================================= */}

      <mesh
        position={[
          0.19,
          0.49,
          0.53,
        ]}
        scale={[
          0.07,
          blink ? 0.015 : 0.08,
          0.05,
        ]}
      >

        <sphereGeometry
          args={[
            1,
            24,
            24,
          ]}
        />

        <meshStandardMaterial
          color="#050708"
          roughness={0.15}
        />

      </mesh>


      {/* =================================
          BEAK
      ================================= */}

      <mesh
        position={[
          0,
          0.33,
          0.61,
        ]}
        rotation={[
          Math.PI / 2,
          0,
          0,
        ]}
      >

        <coneGeometry
          args={[
            0.11,
            0.30,
            4,
          ]}
        />

        <meshStandardMaterial
          color="#d88925"
          roughness={0.55}
        />

      </mesh>


      {/* =================================
          LEFT FLIPPER
      ================================= */}

      <mesh
        ref={leftWing}
        position={[
          -0.70,
          -0.50,
          0,
        ]}
        rotation={[
          0,
          0,
          0.2,
        ]}
        scale={[
          0.24,
          0.72,
          0.17,
        ]}
      >

        <sphereGeometry
          args={[
            1,
            32,
            32,
          ]}
        />

        <meshStandardMaterial
          color="#0c1113"
          roughness={1}
        />

      </mesh>


      {/* =================================
          RIGHT FLIPPER
      ================================= */}

      <mesh
        ref={rightWing}
        position={[
          0.70,
          -0.50,
          0,
        ]}
        rotation={[
          0,
          0,
          -0.2,
        ]}
        scale={[
          0.24,
          0.72,
          0.17,
        ]}
      >

        <sphereGeometry
          args={[
            1,
            32,
            32,
          ]}
        />

        <meshStandardMaterial
          color="#0c1113"
          roughness={1}
        />

      </mesh>


      {/* =================================
          PASSWORD HAND / FLIPPER LEFT
      ================================= */}

      <mesh
        ref={leftHand}
        position={[
          -0.32,
          0.05,
          0.47,
        ]}
        rotation={[
          0,
          0,
          -0.8,
        ]}
        scale={[
          0.16,
          0.45,
          0.13,
        ]}
      >

        <sphereGeometry
          args={[
            1,
            32,
            32,
          ]}
        />

        <meshStandardMaterial
          color="#0b1012"
          roughness={1}
        />

      </mesh>


      {/* =================================
          PASSWORD HAND / FLIPPER RIGHT
      ================================= */}

      <mesh
        ref={rightHand}
        position={[
          0.32,
          0.05,
          0.47,
        ]}
        rotation={[
          0,
          0,
          0.8,
        ]}
        scale={[
          0.16,
          0.45,
          0.13,
        ]}
      >

        <sphereGeometry
          args={[
            1,
            32,
            32,
          ]}
        />

        <meshStandardMaterial
          color="#0b1012"
          roughness={1}
        />

      </mesh>


      {/* =================================
          LEFT FOOT
      ================================= */}

      <mesh
        position={[
          -0.28,
          -1.42,
          0.20,
        ]}
        scale={[
          0.28,
          0.13,
          0.48,
        ]}
      >

        <sphereGeometry
          args={[
            1,
            32,
            32,
          ]}
        />

        <meshStandardMaterial
          color="#d98926"
          roughness={0.7}
        />

      </mesh>


      {/* =================================
          RIGHT FOOT
      ================================= */}

      <mesh
        position={[
          0.28,
          -1.42,
          0.20,
        ]}
        scale={[
          0.28,
          0.13,
          0.48,
        ]}
      >

        <sphereGeometry
          args={[
            1,
            32,
            32,
          ]}
        />

        <meshStandardMaterial
          color="#d98926"
          roughness={0.7}
        />

      </mesh>

    </group>
  );
}

export default Penguin3D;