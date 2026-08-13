function Mountain({ position, scale }) {

  return (
    <group
      position={position}
      scale={scale}
    >

      {/* Mountain body */}
      <mesh castShadow receiveShadow>

        <coneGeometry
          args={[1.8, 4, 5]}
        />

        <meshStandardMaterial
          color="#55798a"
          roughness={1}
        />

      </mesh>

      {/* Snow cap */}
      <mesh
        position={[0, 1.1, 0]}
        scale={[1.02, 0.55, 1.02]}
      >

        <coneGeometry
          args={[1.3, 1.5, 5]}
        />

        <meshStandardMaterial
          color="#f4fcff"
          roughness={0.8}
        />

      </mesh>

    </group>
  );
}

export default Mountain;