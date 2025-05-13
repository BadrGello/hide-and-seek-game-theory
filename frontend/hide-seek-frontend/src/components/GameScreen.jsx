// GameScreen.js
import React from "react";
import "./GameScreen.css";

const GameScreen = ({
    round,
    totalRounds,
    turn,
    playerRole,
    computerRole,
    playerScore,
    computerScore,

    playerRoundsWon,

    roundInfo,

    cellTypes,
    worldMatrix,
    
    hiderProbs,
    seekerProbs,

    onCellClick,
    onReset,
}) => {

    console.log("worldMatrix", worldMatrix);

  return (
    <div className="game-screen">
        <h2>Hide and Seek Game</h2>

        <div className="game-info">
            <p>Round: {round} / {totalRounds}</p>
            <p>Turn: {turn === false ? `Player's Turn (${playerRole})` : `Computer's Turn (${computerRole})`}</p>
            <p>Player Rounds Won: {playerRoundsWon} | Computer Rounds Won: {round-playerRoundsWon-1}</p>
            <p>Player Score: {playerScore} | Computer Score: {computerScore}</p>
            <p>Last Round Info: {roundInfo} </p>
        </div>

        <div className="world">
        {cellTypes.map((type, index) => (
            <div
            key={index}
            className={`cell ${type}`}
            onClick={() => {
                // if (!turn) onCellClick(index)
                    onCellClick(index)
                }}
            >
            <span>{index + 1}</span>
            <span className="type">{type}</span>
            </div>
        ))}
        </div>

      <button className="reset-btn" onClick={onReset}>Reset Game</button>


    <div className="matrix-container">
        <table className="game-matrix">
            <thead>
            <tr>
                <th></th>
                {seekerProbs.map((prob, j) => (
                <th key={`sp-${j}`}>S{j + 1} <br />({prob})</th>
                ))}
            </tr>
            </thead>
            <tbody>
            {worldMatrix.map((row, i) => (
                <tr key={`row-${i}`}>
                <th>H{i + 1} <br />({hiderProbs[i]})</th>
                {row.map((value, j) => (
                    <td key={`cell-${i}-${j}`}>{value}</td>
                ))}
                </tr>
            ))}
            </tbody>
        </table>
    </div>

    </div>
  );
};

export default GameScreen;
