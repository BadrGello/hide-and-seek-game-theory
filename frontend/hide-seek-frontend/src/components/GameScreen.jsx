// GameScreen.js
import React from "react";
import "./GameScreen.css";

const GameScreen = ({
    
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

    round,
    maxRounds,
    isEndless,
    scoreMode,


    onCellClick,
    onReset,
}) => {

    const gameEnded = round > maxRounds && !isEndless
    const getGridColumns = () => {
        if (scoreMode === "proximity2D") {
            return Math.ceil(Math.sqrt(cellTypes.length));;
          }
        return "auto"; 
    }
  return (
    <div className="game-screen">
        <h2>Hide and Seek Game</h2>

        <div className="game-info">
            {!isEndless && (<p>Round: {round} / {maxRounds}</p>)}
            {isEndless && (<p>Round: {round}</p>)}
            <p>Turn: {turn === false ? `Player's Turn (${playerRole})` : `Computer's Turn (${computerRole})`}</p>
            <p>Player Rounds Won: {playerRoundsWon} | Computer Rounds Won: {round-playerRoundsWon-1}</p>
            <p>Player Score: {playerScore} | Computer Score: {computerScore}</p>
            <p>Last Round Info: {roundInfo} </p>
        </div>

        <div className={`world ${scoreMode === "proximity2D" ? "grid-mode" : ""}`}
            style={{
                gridTemplateColumns: `repeat(${getGridColumns()}, 80px)`,
            }}>
                
            {cellTypes.map((type, index) => (
            <div
                key={index}
                className={`cell ${type}`}
                onClick={() => {
                    if (!gameEnded) onCellClick(index);
                }}
            >
                <span>{index + 1}</span>
                <span className="type">{type}</span>
            </div>
        ))}
        </div>

        <button className="reset-btn" onClick={onReset}>Reset Game</button>

    <div className="matrix-wrapper">
    <div className="matrix-container">
        
        <table className="game-matrix">
            <thead>
            <tr>
                <th></th>
                {seekerProbs.map((prob, j) => (
                <th key={`sp-${j}`}>S{j + 1} <br />({Number(prob).toFixed(3)})</th>
                ))}
            </tr>
            </thead>
            <tbody>
            {worldMatrix.map((row, i) => (
                <tr key={`row-${i}`}>
                <th>H{i + 1} <br />({Number(hiderProbs[i]).toFixed(3)})</th>
                {row.map((value, j) => (
                    <td key={`cell-${i}-${j}`}>{value}</td>
                ))}
                </tr>
            ))}
            </tbody>
        </table>
        </div>
    </div>

    </div>
  );
};

export default GameScreen;
