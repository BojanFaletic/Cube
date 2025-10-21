import React from 'react';
import { Box } from '@react-three/drei';

const Cubie = ({ position, colors }) => {
  return (
    <Box args={[1, 1, 1]} position={position}>
      {colors.map((color, index) => (
        <meshStandardMaterial key={index} attach={`material-${index}`} color={color} />
      ))}
    </Box>
  );
};

export default Cubie;
