import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

function SnowParticles({ count = 1500 }) {

  const ref = useRef();

  const positions = useMemo(() => {

    const data = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {

      data[i * 3] =
        (Math.random() - 0.5) * 20;

      data[i * 3 + 1] =
        Math.random() * 12;

      data[i * 3 + 2] =
        (Math.random() - 0.5) * 15;
    }

    return data;

  }, [count]);

  useFrame((state, delta) => {

    if (!ref.current) return;

    const position =
      ref.current.geometry.attributes.position;

    for (let i = 0; i < count; i++) {

      const y =
        i * 3 + 1;

      const x =
        i * 3;

      position.array[y] -=
        delta * (0.3 + (i % 5) * 0.05);

      // Wind
      position.array[x] +=
        Math.sin(state.clock.elapsedTime + i) *
        delta *
        0.15;

      if (position.array[y] < -3) {
        position.array[y] = 10;
      }

      if (position.array[x] > 10) {
        position.array[x] = -10;
      }
    }

    position.needsUpdate = true;

  });

  return (
    <points ref={ref}>

      <bufferGeometry>

        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />

      </bufferGeometry>

      <pointsMaterial
        color="#ffffff"
        size={0.035}
        transparent
        opacity={0.8}
        depthWrite={false}
      />

    </points>
  );
}

export default SnowParticles;