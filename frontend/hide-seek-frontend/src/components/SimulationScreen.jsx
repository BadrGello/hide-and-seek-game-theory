// GameScreen.js
import React from "react";
import "./GameScreen.css";

const SimulationScreen = ({
    
    simulationResults,

    cellTypes,
    worldMatrix,
    
    hiderProbs,
    seekerProbs,

    maxRounds,
    scoreMode,

    onReset,
}) => {
    const gameEnded = true
    const finalResult = simulationResults[simulationResults.length - 1];
    
    const totalRounds = simulationResults.length;

    const hiderFreq = Array(cellTypes.length).fill(0);
    const seekerFreq = Array(cellTypes.length).fill(0);

    simulationResults.forEach(result => {
        hiderFreq[result.hiderPlayedCell-1]++;
        seekerFreq[result.seekerPlayedCell-1]++;
    });


    const getGridColumns = () => {
        if (scoreMode === "proximity2D") {
            return Math.ceil(Math.sqrt(cellTypes.length));;
          }
        return "auto"; 
    }
  return (
    <div className="game-screen">
        <h2>Hide and Seek Simulation Results</h2>

        <button className="reset-btn" onClick={onReset}>Reset Game</button>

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


        <div className="matrix-container">
            {/* Final Round Summary Section */}
            <div className="final-summary">
                <h3>Final Round Result</h3>
                <div className="summary-row">
                <div><strong>Round:</strong> {simulationResults.length}</div>
                <div><strong>Hider Played Cell:</strong> {finalResult.hiderPlayedCell}</div>
                <div><strong>Seeker Played Cell:</strong> {finalResult.seekerPlayedCell}</div>
                <div><strong>Hider Score:</strong> {finalResult.hiderScore}</div>
                <div><strong>Seeker Score:</strong> {finalResult.seekerScore}</div>
                <div><strong>Hider Rounds Won:</strong> {finalResult.hiderRoundsWon}</div>
                <div><strong>Seeker Rounds Won:</strong> {finalResult.seekerRoundsWon}</div>
                </div>
            </div>
            
            <div className="probabilities-container">
                <div className="probabilities-column">
                    <h3>Hider Cell Probabilities:</h3>
                    <ul>
                        {hiderFreq.map((count, cell) => (
                        <li key={`hider-${cell+1}`}>
                           <strong> Cell {cell+1}:</strong> {count / totalRounds} ( {(count / totalRounds * 100).toFixed(3)}% )
                        </li>
                        ))}
                    </ul>
                </div>

                <div className="probabilities-column">
                    <h3>Seeker Cell Probabilities:</h3>
                    <ul>
                        {seekerFreq.map((count, cell) => (
                        <li key={`seeker-${cell+1}`}>
                            <strong>Cell {cell+1}:</strong> {count / totalRounds} ( {(count / totalRounds * 100).toFixed(3)}% )
                        </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="matrix-wrapper">
            <table className="game-matrix">
                <thead>
                <tr>
                    <th>Round</th>
                    <th>Hider Played Cell</th>
                    <th>Seeker Played Cell</th>
                    <th>Hider Score</th>
                    <th>Seeker Score</th>
                    <th>Hider Rounds Won</th>
                    <th>Seeker Rounds Won</th>
                    
                </tr>
                </thead>
                <tbody>
                {simulationResults.map((result, index) => (
                    <tr
                    key={index}
                    className={index === simulationResults.length - 1 ? "final-round" : ""}
                    >
                    <td>{index + 1}</td>
                    <td>{result.hiderPlayedCell}</td>
                    <td>{result.seekerPlayedCell}</td>
                    <td>{result.hiderScore}</td>
                    <td>{result.seekerScore}</td>
                    <td>{result.hiderRoundsWon}</td>
                    <td>{result.seekerRoundsWon}</td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
        </div>

      

    </div>
  );
};

export default SimulationScreen;
