import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Cubie from './Cubie';

const Cube = ({ cubeState }) => {
  const spacing = 1.05;

  return (
    <Canvas>
      <ambientLight />
      <pointLight position={[10, 10, 10]} />
      {cubeState.map(cubie => (
        <Cubie
          key={cubie.id}
          position={cubie.position.map(p => p * spacing)}
          colors={cubie.colors}
        />
      ))}
      <OrbitControls />
    </Canvas>
  );
};

export default Cube;
