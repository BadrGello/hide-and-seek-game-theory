import { useState } from 'react'
import MainMenu from "./components/MainMenu";
import './App.css'
import HumanVsAISetup from './components/HumanVsAISetup';

const gameModeConst = {
  human : "human",
  simulation : "simulation",
}

function App() {
  const [gameMode, setGameMode] = useState(null);
  const [gameConfig, setGameConfig] = useState({
    humanRole : null,
    worldSize : null,
  });

  const [gameData, setGameData] = useState(null);

  const handleSelectMode = (selectedMode) => {
    setGameMode(selectedMode);
    console.log("Selected mode:", selectedMode);
  };

  const handleOnStart = (config) => {
    setGameConfig(config)
    // console.log(gameConfig)

  }

  return (
    <>
      {!gameMode && (
        <MainMenu onSelectMode={handleSelectMode} /> 
        
      )}
    
      {!gameConfig.humanRole && gameMode == gameModeConst.human && (
        <HumanVsAISetup onStart={handleOnStart} />
      )}

      {/* Game started */}
      {gameConfig.humanRole && (
        <h3>Game Started: Human Role: {gameConfig.humanRole}, World Size: {gameConfig.worldSize}</h3>
      )}


    </>
  )
}

export default App
