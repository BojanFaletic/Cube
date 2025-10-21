const CUBE_COLORS = {
  WHITE: '#FFFFFF',
  YELLOW: '#FFFF00',
  BLUE: '#0000FF',
  GREEN: '#00FF00',
  RED: '#FF0000',
  ORANGE: '#FFA500',
  BLACK: '#000000',
};

const getInitialCubeState = () => {
  const cubeState = [];
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        if (x === 0 && y === 0 && z === 0) continue;
        cubeState.push({
          id: `${x}${y}${z}`,
          position: [x, y, z],
          colors: getCubieColors(x, y, z),
        });
      }
    }
  }
  return cubeState;
};

const getCubieColors = (x, y, z) => {
  const colors = Array(6).fill(CUBE_COLORS.BLACK);
  if (x === 1) colors[0] = CUBE_COLORS.RED;
  if (x === -1) colors[1] = CUBE_COLORS.ORANGE;
  if (y === 1) colors[2] = CUBE_COLORS.WHITE;
  if (y === -1) colors[3] = CUBE_COLORS.YELLOW;
  if (z === 1) colors[4] = CUBE_COLORS.BLUE;
  if (z === -1) colors[5] = CUBE_COLORS.GREEN;
  return colors;
};

const rotateFace = (state, face, clockwise = true) => {
  const newState = JSON.parse(JSON.stringify(state));

  const cubiesOnFace = newState.filter(cubie => {
    if (face === 'U') return cubie.position[1] === 1;
    if (face === 'D') return cubie.position[1] === -1;
    if (face === 'L') return cubie.position[0] === -1;
    if (face === 'R') return cubie.position[0] === 1;
    if (face === 'F') return cubie.position[2] === 1;
    if (face === 'B') return cubie.position[2] === -1;
    return false;
  });

  cubiesOnFace.forEach(cubie => {
    const [x, y, z] = cubie.position;
    const colors = cubie.colors;

    // Position transformations
    if (face === 'U') clockwise ? cubie.position = [z, y, -x] : cubie.position = [-z, y, x];
    if (face === 'D') clockwise ? cubie.position = [-z, y, x] : cubie.position = [z, y, -x];
    if (face === 'L') clockwise ? cubie.position = [x, -z, y] : cubie.position = [x, z, -y];
    if (face === 'R') clockwise ? cubie.position = [x, z, -y] : cubie.position = [x, -z, y];
    if (face === 'F') clockwise ? cubie.position = [-y, x, z] : cubie.position = [y, -x, z];
    if (face === 'B') clockwise ? cubie.position = [y, -x, z] : cubie.position = [-y, x, z];

    // Color transformations
    const newColors = [...colors];
    if (face === 'U' || face === 'D') { // Y-axis rotation
      const order = (face === 'U' && clockwise) || (face === 'D' && !clockwise) ? [4, 5, 2, 3, 1, 0] : [5, 4, 2, 3, 0, 1];
      order.forEach((from, to) => newColors[to] = colors[from]);
    }
    if (face === 'L' || face === 'R') { // X-axis rotation
      const order = (face === 'R' && clockwise) || (face === 'L' && !clockwise) ? [0, 1, 4, 5, 3, 2] : [0, 1, 5, 4, 2, 3];
      order.forEach((from, to) => newColors[to] = colors[from]);
    }
    if (face === 'F' || face === 'B') { // Z-axis rotation
      const order = (face === 'F' && clockwise) || (face === 'B' && !clockwise) ? [2, 3, 1, 0, 4, 5] : [3, 2, 0, 1, 4, 5];
      order.forEach((from, to) => newColors[to] = colors[from]);
    }
    cubie.colors = newColors;
  });

  return newState;
};

export const U = (state) => rotateFace(state, 'U');
export const U_PRIME = (state) => rotateFace(state, 'U', false);
export const D = (state) => rotateFace(state, 'D');
export const D_PRIME = (state) => rotateFace(state, 'D', false);
export const L = (state) => rotateFace(state, 'L');
export const L_PRIME = (state) => rotateFace(state, 'L', false);
export const R = (state) => rotateFace(state, 'R');
export const R_PRIME = (state) => rotateFace(state, 'R', false);
export const F = (state) => rotateFace(state, 'F');
export const F_PRIME = (state) => rotateFace(state, 'F', false);
export const B = (state) => rotateFace(state, 'B');
export const B_PRIME = (state) => rotateFace(state, 'B', false);


export { getInitialCubeState, CUBE_COLORS };
