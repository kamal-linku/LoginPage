import {
  useMemo,
  useRef,
} from "react";

import { useFrame } from "@react-three/fiber";


function SnowParticles() {

  const points = useRef();

  const count = 2500;

  const positions = useMemo(() => {

    const array = new Float32Array(
      count * 3
    );

    for (
      let i = 0;
      i < count * 3;
      i += 3
    ) {

      array[i] =
        (Math.random() - 0.5) * 35;

      array[i + 1] =
        Math.random() * 18 - 2;

      array[i + 2] =
        (Math.random() - 0.5) * 25;

    }

    return array;

  }, []);

  useFrame((state, delta) => {

    if (!points.current) return;

    const position =
      points.current.geometry
        .attributes
        .position;

    for (
      let i = 0;
      i < count;
      i++
    ) {

      const y =
        position.getY(i);

      const x =
        position.getX(i);

      position.setY(
        i,
        y - delta * 1.1
      );

      position.setX(
        i,
        x - delta * 0.35
      );

      if (y < -3) {

        position.setY(
          i,
          15
        );

      }

      if (x < -18) {

        position.setX(
          i,
          18
        );

      }

    }

    position.needsUpdate = true;

  });

  return (
    <points ref={points}>

      <bufferGeometry>

        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />

      </bufferGeometry>

      <pointsMaterial
        size={0.045}
        color="#ffffff"
        transparent
        opacity={0.8}
        sizeAttenuation
      />

    </points>
  );
}

export default SnowParticles;