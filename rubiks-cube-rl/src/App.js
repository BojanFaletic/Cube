import React, { useState, useEffect, useCallback } from 'react';
import Cube from './components/Cube';
import Controls from './components/Controls';
import { getInitialCubeState, U, U_PRIME, D, D_PRIME, L, L_PRIME, R, R_PRIME, F, F_PRIME, B, B_PRIME } from './logic/cubeLogic';
import * as rlApi from './logic/rlApi';
import './App.css';

const allMoves = [U, U_PRIME, D, D_PRIME, L, L_PRIME, R, R_PRIME, F, F_PRIME, B, B_PRIME];
const allMoveNames = ['U', 'U_PRIME', 'D', 'D_PRIME', 'L', 'L_PRIME', 'R', 'R_PRIME', 'F', 'F_PRIME', 'B', 'B_PRIME'];

function App() {
  const [cubeState, setCubeState] = useState([]);

  useEffect(() => {
    setCubeState(getInitialCubeState());
  }, []);

  const scramble = useCallback(() => {
    let state = getInitialCubeState();
    for (let i = 0; i < 20; i++) {
      const randomMove = allMoves[Math.floor(Math.random() * allMoves.length)];
      state = randomMove(state);
    }
    setCubeState(state);
  }, []);

  const moves = {
    U: () => setCubeState(prevState => U(prevState)),
    U_PRIME: () => setCubeState(prevState => U_PRIME(prevState)),
    D: () => setCubeState(prevState => D(prevState)),
    D_PRIME: () => setCubeState(prevState => D_PRIME(prevState)),
    L: () => setCubeState(prevState => L(prevState)),
    L_PRIME: () => setCubeState(prevState => L_PRIME(prevState)),
    R: () => setCubeState(prevState => R(prevState)),
    R_PRIME: () => setCubeState(prevState => R_PRIME(prevState)),
    F: () => setCubeState(prevState => F(prevState)),
    F_PRIME: () => setCubeState(prevState => F_PRIME(prevState)),
    B: () => setCubeState(prevState => B(prevState)),
    B_PRIME: () => setCubeState(prevState => B_PRIME(prevState)),
    scramble: scramble,
    reset: () => setCubeState(getInitialCubeState()),
    randomMove: () => {
      const randomMoveName = allMoveNames[Math.floor(Math.random() * allMoveNames.length)];
      const { newState } = rlApi.step(cubeState, randomMoveName);
      setCubeState(newState);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Rubik's Cube RL</h1>
        <p>A web-based Rubik's Cube environment for reinforcement learning and manual play.</p>
      </header>
      <main className="main-content">
        <div className="cube-container">
          <Cube cubeState={cubeState} />
        </div>
        <div className="controls-container">
          <Controls moves={moves} />
        </div>
      </main>
    </div>
  );
}

export default App;
