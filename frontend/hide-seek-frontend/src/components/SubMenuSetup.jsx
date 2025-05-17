import { useState } from "react";

const role = {
    hider : "hider",
    seeker : "seeker",
}

const scoreModeCosnt = {
    default : "default",
    proximity : "proximity",
    proximity2D : "proximity2D",
}

function SubMenuSetup({ onStart, simulationMode }){

    // World size
    const [worldSize, setWorldSize] = useState(3);
    // Human role
    const [humanRole, setHumanRole] = useState(role.hider);
    // Number of Rounds
    const [maxRounds, setMaxRounds] = useState(5);
    // Endless rounds
    const [isEndless, setIsEndless] = useState(false);
    // Bonus
    const [scoreMode, setScoreMode] = useState(scoreModeCosnt.default);

    const handleStart = () => {
        onStart({worldSize, humanRole, maxRounds, isEndless, scoreMode}) 
    }    

    return (
        <>
            <div className="setup-container">
            {!simulationMode && (<h2>Human vs Computer Setup</h2>)}
            {simulationMode && (<h2>Simulation Setup</h2>)}

            {!simulationMode && (<div className="setup-option">
                <label>Choose Your Role:</label>
                <select value={humanRole} onChange={(e) => setHumanRole(e.target.value)}>
                <option value= {role.hider} >Hider</option>
                <option value= {role.seeker} >Seeker</option>
                </select>
            </div>) }

            <div className="setup-option">
                <label>World Size (N{scoreMode == scoreModeCosnt.proximity2D ? "*N" : ""}):</label>
                <input
                type="number"
                min="2"
                value={worldSize}
                onChange={(e) => setWorldSize(parseInt(e.target.value))}
                />
            </div>

            {!simulationMode && (<div className="setup-option">
                <label>
                    <input
                    type="checkbox"
                    checked={isEndless}
                    onChange={(e) => setIsEndless(e.target.checked)}
                    />
                    Endless Rounds
                </label>
                </div>)}

            <div className="setup-option">
                <label>Number of Rounds:</label>
                <input
                    type="number"
                    min="1"
                    value={maxRounds}
                    disabled={isEndless}
                    onChange={(e) => setMaxRounds(parseInt(e.target.value))}
                />
            </div>


            <div className="setup-option">
                <label>Scoring Mode:</label>
                <select value={scoreMode} onChange={(e) => setScoreMode(e.target.value)}>
                <option value= {scoreModeCosnt.default} >Default</option>
                <option value= {scoreModeCosnt.proximity} >Proximity</option>
                <option value= {scoreModeCosnt.proximity2D} >Proximity 2D</option>
                </select>
            </div>

            <button onClick={handleStart}>Start Game</button>
            </div>
        </>
    )

}

export default SubMenuSetup;