function Mountain({
  position = [0, 0, 0],
  scale = [1, 1, 1],
}) {

  return (
    <group
      position={position}
      scale={scale}
    >

      {/* Dark mountain */}
      <mesh>

        <coneGeometry
          args={[
            1.5,
            3,
            6,
          ]}
        />

        <meshStandardMaterial
          color="#263b47"
          roughness={1}
        />

      </mesh>

      {/* Snow cap */}
      <mesh
        position={[
          0,
          0.7,
          0,
        ]}
      >

        <coneGeometry
          args={[
            0.95,
            1.8,
            6,
          ]}
        />

        <meshStandardMaterial
          color="#edf8fb"
          roughness={0.9}
        />

      </mesh>

    </group>
  );
}

export default Mountain;