import React from "react";

 function MainMenu({ onSelectMode }) {
  return (
    <div className="menu-container">
      <h1>Hide and Seek Game</h1>
      <div className="menu-buttons">
        <button onClick={() => onSelectMode("human")}>Human vs Computer</button>
        <button onClick={() => onSelectMode("simulation")}>Simulation</button>
      </div>
    </div>
  );
}

export default MainMenu