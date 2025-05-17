import { useState, useEffect } from 'react'
import MainMenu from "./components/MainMenu";
import './App.css'
import SubMenuSetup from './components/SubMenuSetup.jsx';
import GameScreen from './components/GameScreen.jsx';
import axios from 'axios';
import SimulationScreen from './components/SimulationScreen.jsx';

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

const scoreModeCosnt = {
  default : "default",
  proximity : "proximity",
  proximity2D : "proximity2D",
}

const initialGameConfig = {
  gameMode : null,
  humanRole : null,
  worldSize : null,
  maxRounds : null,
  isEndless : null,
  scoreMode : null,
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

  theChosenCell : null,
  AIPlayedCell : null,

  cellTypes : cellTypesEx,
  worldMatrix : worldMatrixEX,
  // cellTypes : null,
  // worldMatrix : null,

  hiderProbs : [0.2, 0.3, 0.1, 0.4],
  seekerProbs : [0.25, 0.25, 0.25, 0.25],
  // hiderProbs : null,
  // seekerProbs : null,

}




function App() {
  const [gameMode, setGameMode] = useState(null);
  const [gameConfig, setGameConfig] = useState(initialGameConfig);

  const [gameData, setGameData] = useState(initialGameData);

  const [showSubMenu, setShowSubMenu] = useState(false);

  const [simulationResults, setSimulationResults] = useState(null);

  const handleSelectMode = (selectedMode) => {
    setGameMode(selectedMode);
    setShowSubMenu(true);
    // console.log("Selected mode:", selectedMode);
  };

  
  const handleOnStart = ({worldSize, humanRole, maxRounds, isEndless, scoreMode}) => {
    const config = {
      gameMode : gameMode,
      worldSize,
      humanRole,
      isEndless : isEndless,
      maxRounds : maxRounds,
      scoreMode : scoreMode,
      proximityScore : scoreMode == scoreModeCosnt.proximity ? true : false,
      proximityScore2D : scoreMode == scoreModeCosnt.proximity2D ? true : false,
    }

    setGameConfig(config)

    setGameData(prevData => ({
      ...prevData,
      playerRole : config.humanRole,
      computerRole : config.humanRole === roleConst.hider ? roleConst.seeker : roleConst.hider,
    }));

    postGameConfig(config)

    setShowSubMenu(false);

    if (gameMode == gameModeConst.simulation){
      // getSimulationResults();
    }
    
    // console.log(gameConfig)

  }

  // Reset button
  const handleReset = () => {
    setGameConfig(initialGameConfig);
    setGameMode(null);
    setGameData(initialGameData);
    postResetGame();
  };

  const [shouldPost, setShouldPost] = useState(false);

  // In human mode only
  const handleCellClick = (index) => {
    console.log("Clicked on place:", index + 1);

    const theChosenCell=(index+1)  

    setGameData(prevData => ({
      ...prevData,
      theChosenCell : theChosenCell,
    }));
    
    setShouldPost(true)
    
    console.log(gameData);
    
  };

  useEffect(() => {
    if (shouldPost) {
      postGameData();
      setShouldPost(false);
    }
  }, [gameData, shouldPost]);

  const postGameData = () => {
    axios.post('http://127.0.0.1:5000/update-scores', gameData)
      .then(response => {
        const { status, hiderScore, seekerScore, AIPlayedCell, hiderWon } = response.data;
        console.log("Response: ", response)
        setGameData(prev => ({
          ...prev,
          round: prev.round + 1,
          playerScore : prev.playerRole == roleConst.hider ? hiderScore : seekerScore,
          computerScore : prev.computerRole == roleConst.hider ? hiderScore : seekerScore,
          AIPlayedCell : AIPlayedCell,
          playerRoundsWon : prev.playerRole == roleConst.hider && hiderWon || prev.playerRole == roleConst.seeker && !hiderWon  ? prev.playerRoundsWon+1 : prev.playerRoundsWon,
          roundInfo : prev.playerRole == roleConst.hider ? 
                                "Hider chose cell " + (prev.theChosenCell) + " | Seeker chose cell " + (AIPlayedCell) :
                                "Hider chose cell " + (AIPlayedCell) + " | Seeker chose cell " + (prev.theChosenCell)
        }));
      })
      .catch(error => {
        console.error("Error getting initial game data:", error);
      });
    

  }

  const postGameConfig = (config) => {

    axios.post('http://127.0.0.1:5000/get-initial-game-data', config)
      .then(response => {
        const { cellTypes, worldMatrix, hiderProbs, seekerProbs } = response.data;
        console.log("Response: ", response)
        if (gameMode == gameModeConst.simulation){
          getSimulationResults(worldMatrix)
        }
        setGameData(prev => ({
          ...prev,
          cellTypes,
          worldMatrix,
          hiderProbs,
          seekerProbs,
        }));
      })
      .catch(error => {
        console.error("Error getting initial game data:", error);
      });

  }

  const postResetGame = () => {
    axios.post('http://127.0.0.1:5000/game_reset', {str : "reset"})
      .then(response => {
        const data = response.data;
        console.log("Response: ", response)
      })
      .catch(error => {
        console.error("Error reseting:", error);
      });
  }

  const getSimulationResults = (worldMatrixIn) => {
    axios.post('http://127.0.0.1:5000/get_simulation_results', {worldMatrix : worldMatrixIn})
      .then(response => {
        const data = response.data;
        console.log("Response: ", response)
        setSimulationResults(data.simulationResults)


      })
      .catch(error => {
        console.error("Error getting simulation data:", error);
      });
  }
  
  return (
    <>
      {!gameMode && (
        <MainMenu onSelectMode={handleSelectMode} /> 
        
      )}
    
      {showSubMenu && (
        <SubMenuSetup onStart={handleOnStart} simulationMode={gameMode == gameModeConst.simulation}/>
      )}

      {/* Game started */}
      {gameConfig.gameMode == gameModeConst.human && (
        <GameScreen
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

          round={gameData.round}
          maxRounds={gameConfig.maxRounds}
          isEndless={gameConfig.isEndless}
          scoreMode={gameConfig.scoreMode}

          onCellClick={handleCellClick}
          onReset={handleReset}
        />

      )}

      {/* Simulation started */}
      {gameConfig.gameMode == gameModeConst.simulation && simulationResults &&  (
        <SimulationScreen

          simulationResults={simulationResults}

          cellTypes={gameData.cellTypes}
          worldMatrix={gameData.worldMatrix}

          hiderProbs={gameData.hiderProbs}
          seekerProbs={gameData.seekerProbs}

          scoreMode={gameConfig.scoreMode}
      
          maxRounds={gameConfig.maxRounds}
        
          onReset={handleReset}
        />

      )}

    </>
  )
}

export default App
