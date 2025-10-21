import React from 'react';
import './Controls.css';

const Controls = ({ moves }) => {
  return (
    <div className="controls">
      <div className="move-buttons">
        <button onClick={moves.U}>U</button>
        <button onClick={moves.U_PRIME}>U'</button>
        <button onClick={moves.D}>D</button>
        <button onClick={moves.D_PRIME}>D'</button>
        <button onClick={moves.L}>L</button>
        <button onClick={moves.L_PRIME}>L'</button>
        <button onClick={moves.R}>R</button>
        <button onClick={moves.R_PRIME}>R'</button>
        <button onClick={moves.F}>F</button>
        <button onClick={moves.F_PRIME}>F'</button>
        <button onClick={moves.B}>B</button>
        <button onClick={moves.B_PRIME}>B'</button>
      </div>
      <div className="utility-buttons">
        <button onClick={moves.scramble}>Scramble</button>
        <button onClick={moves.reset}>Reset</button>
        <button onClick={moves.randomMove}>Random Move</button>
      </div>
    </div>
  );
};

export default Controls;
