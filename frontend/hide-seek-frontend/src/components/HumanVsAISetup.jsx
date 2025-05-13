import { useState } from "react";

const role = {
    hider : "hider",
    seeker : "seeker",
}

function HumanVsAISetup({ onStart  }){

    // World size
    const [worldSize, setWorldSize] = useState(2);
    // Human role
    const [humanRole, setHumanRole] = useState(role.hider);

    const handleStart = () => {
        if (worldSize < 2) {
            alert("World size must be at least 2");
        }
        onStart({worldSize, humanRole}) 
    }    

    return (
        <>
            <div className="setup-container">
            <h2>Human vs Computer Setup</h2>

            <div className="setup-option">
                <label>Choose Your Role:</label>
                <select value={humanRole} onChange={(e) => setHumanRole(e.target.value)}>
                <option value= {role.hider} >Hider</option>
                <option value= {role.seeker} >Seeker</option>
                </select>
            </div>

            <div className="setup-option">
                <label>World Size (N):</label>
                <input
                type="number"
                min="2"
                value={worldSize}
                onChange={(e) => setWorldSize(parseInt(e.target.value))}
                />
            </div>

            <button onClick={handleStart}>Start Game</button>
            </div>
        </>
    )

}

export default HumanVsAISetup;