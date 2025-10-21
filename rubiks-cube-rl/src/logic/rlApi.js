import { getInitialCubeState, U, U_PRIME, D, D_PRIME, L, L_PRIME, R, R_PRIME, F, F_PRIME, B, B_PRIME } from './cubeLogic';

const moves = {
  U: U,
  U_PRIME: U_PRIME,
  D: D,
  D_PRIME: D_PRIME,
  L: L,
  L_PRIME: L_PRIME,
  R: R,
  R_PRIME: R_PRIME,
  F: F,
  F_PRIME: F_PRIME,
  B: B,
  B_PRIME: B_PRIME,
};

const getFaceColor = (cubie, face) => {
  if (face === 'U') return cubie.colors[2];
  if (face === 'D') return cubie.colors[3];
  if (face === 'L') return cubie.colors[1];
  if (face === 'R') return cubie.colors[0];
  if (face === 'F') return cubie.colors[4];
  if (face === 'B') return cubie.colors[5];
  return null;
}

export const isSolved = (state) => {
  const faces = ['U', 'D', 'L', 'R', 'F', 'B'];
  for (const face of faces) {
    const cubiesOnFace = state.filter(cubie => {
      if (face === 'U') return cubie.position[1] === 1;
      if (face === 'D') return cubie.position[1] === -1;
      if (face === 'L') return cubie.position[0] === -1;
      if (face === 'R') return cubie.position[0] === 1;
      if (face === 'F') return cubie.position[2] === 1;
      if (face === 'B') return cubie.position[2] === -1;
      return false;
    });

    const centerCubie = cubiesOnFace.find(cubie => {
        if (face === 'U' || face === 'D') return cubie.position[0] === 0 && cubie.position[2] === 0;
        if (face === 'L' || face === 'R') return cubie.position[1] === 0 && cubie.position[2] === 0;
        if (face === 'F' || face === 'B') return cubie.position[0] === 0 && cubie.position[1] === 0;
        return false;
    });

    const faceColor = getFaceColor(centerCubie, face);

    for (const cubie of cubiesOnFace) {
      if (getFaceColor(cubie, face) !== faceColor) {
        return false;
      }
    }
  }
  return true;
};

const getReward = (state) => {
  if (isSolved(state)) {
    return 100;
  }
  return -1;
};

export const reset = () => {
  return getInitialCubeState();
};

export const step = (state, action) => {
  if (moves[action]) {
    const newState = moves[action](state);
    const reward = getReward(newState);
    const done = isSolved(newState);
    return { newState, reward, done };
  }
  return { newState: state, reward: -10, done: false }; // Invalid action
};
