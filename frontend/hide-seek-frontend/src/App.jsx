import { useState } from 'react'
import MainMenu from "./components/MainMenu";
import './App.css'
import HumanVsAISetup from './components/HumanVsAISetup';
import GameScreen from './components/GameScreen.jsx';
import axios from 'axios';

const gameModeConst = {
  human : "human",
  simulation : "simulation",
}

const roleConst = {
  hider : "hider",
  seeker : "seeker",
}

const cellType = {
  easy : "easy",
  neutral : "neutral",
  hard : "hard",
}

const initialGameConfig = {
  gameMode : null,
  humanRole : null,
  worldSize : null,
  // totalRounds : null,
}


// examples
const cellTypesEx = [cellType.neutral, cellType.easy, cellType.hard, cellType.easy];
const worldMatrixEX = [
  [-1,  1,  1,  1],
  [ 2, -1,  2,  2],
  [ 1,  1, -3,  1],
  [ 2,  2,  2, -1]
];

const initialGameData = {

  round : 1,
  totalRounds : 5,
  turn : false,
  playerScore : 0,
  computerScore : 0,
  playerRole : null,
  computerRole : null,
  playerRoundsWon : 0,

  roundInfo : "",

  cellTypes : cellTypesEx,
  worldMatrix : worldMatrixEX ,

  hiderProbs : [0.2, 0.3, 0.1, 0.4],
  seekerProbs : [0.25, 0.25, 0.25, 0.25],

}




function App() {
  const [gameMode, setGameMode] = useState(null);
  const [gameConfig, setGameConfig] = useState(initialGameConfig);

  const [gameData, setGameData] = useState(initialGameData);

  const handleSelectMode = (selectedMode) => {
    setGameMode(selectedMode);
    console.log("Selected mode:", selectedMode);
  };

  // Human mode
  const handleOnStart = (config) => {
    setGameConfig(config)
    config.humanRole
    config.worldSize
    setGameData(prevData => ({
      ...prevData,
      playerRole : config.humanRole,
      computerRole : config.humanRole === roleConst.hider ? roleConst.seeker : roleConst.hider,
    }));

    postGameConfig()
    
    // console.log(gameConfig)

  }

  // Reset button
  const handleReset = () => {
    setGameConfig(initialGameConfig);
    setGameMode(null);
    setGameData(initialGameData);
  };

  // In human mode only
  const handleCellClick = (index) => {
    console.log("Clicked on place:", index + 1);
    
    const newPlayerScore = 5
    const newComputerScore = 7
    const roundInfo = !gameData.turn ? "Player chose cell " + (index+1) : "Computer chose cell " + (index+1)  
    const playerWon = true

    setGameData(prevData => ({
      ...prevData,
      round: prevData.round + 1,
      turn : !prevData.turn,
      playerScore : newPlayerScore,
      computerScore : newComputerScore,
      roundInfo : roundInfo,
      playerRoundsWon : playerWon ? prevData.playerRoundsWon+1 : prevData.playerRoundsWon,
    }));

    console.log(gameData);
    
  };

  const postGameData = () => {
    axios.post('http://127.0.0.1:5000/get-initial-game-data', {
      playerScore: 5,
      computerScore: 7
    })
    .then(res => console.log(res.data))
    .catch(err => console.error(err));
    

  }

  const postGameConfig = () => {

    axios.post('http://127.0.0.1:5000/get-initial-game-data', gameConfig)
      .then(response => {
        const { cellTypes, worldMatrix, hiderProbs, seekerProbs } = response.data;
        console.log("Response: ", response)
        setGameData(prev => ({
          ...prev,
          cellTypes,
          worldMatrix,
          hiderProbs,
          seekerProbs
        }));
      })
      .catch(error => {
        console.error("Error getting initial game data:", error);
      });

  }

  const postResetGame = () => {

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
        // <h3>Game Started: Human Role: {gameConfig.humanRole}, World Size: {gameConfig.worldSize}</h3>
        <GameScreen
          round={gameData.round}
          totalRounds={gameData.totalRounds}
          turn={gameData.turn}
          playerRole={gameData.playerRole}
          computerRole={gameData.computerRole}
          playerScore={gameData.playerScore}
          computerScore={gameData.computerScore}

          playerRoundsWon={gameData.playerRoundsWon}

          roundInfo={gameData.roundInfo}

          cellTypes={gameData.cellTypes}
          worldMatrix={gameData.worldMatrix}

          hiderProbs={gameData.hiderProbs}
          seekerProbs={gameData.seekerProbs}

          onCellClick={handleCellClick}
          onReset={handleReset}
        />

      )}


    </>
  )
}

export default App
