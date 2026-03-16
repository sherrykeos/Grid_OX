import React, { useState, useEffect } from 'react'
import Header from '../components/Header'
import Grid from '../components/Grid'
import Botface from '../components/Botface'
import ResultModal from '../components/ResultModal'

const game = () => {
  const [count, setCount] = useState(0);
  const [scores, setScores] = useState({ x: 0, o: 0 });
  const [winner, setWinner] = useState(null);
const [resetKey, setResetKey] = useState(0);
  // 1. Create the state for gameMode here
  const [gameMode, setGameMode] = useState("Local");

  const [botMessage, setBotMessage] = useState("System Online");

  useEffect(() => {
    setBotMessage(`Mode changed to ${gameMode}`);
  }, [gameMode]);

  const updateScore = (winner) => {
    if (winner === "X") setScores(prev => ({ ...prev, x: prev.x + 1 }));
    else setScores(prev => ({ ...prev, o: prev.o + 1 }));
  };

  const resetScores = () => {
    setScores({ x: 0, o: 0 });
  };

 // This function must be passed to Grid
const handleWin = (winningPlayer) => {
    setWinner(winningPlayer); // This triggers the Modal
    
    // Update the score as well
    if (winningPlayer === "X") setScores(prev => ({ ...prev, x: prev.x + 1 }));
    else setScores(prev => ({ ...prev, o: prev.o + 1 }));
};

const resetGame = () => {
    setWinner(null);
    setCount(0);
    // Note: To reset the Grid board, we can use a "key" trick
    // Changing the key forces React to fully unmount and remount the component
    setResetKey(prev => prev + 1); 
};



  return (
    <div className="flex flex-col items-center bg-transparent min-h-full text-white p-4 md:p-10 relative">
      {/* Pass gameMode AND setGameMode to Header so it can change it */}
      <Header 
        count={count} 
        scores={scores} 
        gameMode={gameMode} 
        setGameMode={setGameMode} 
        botMessage={botMessage}
        resetScores={resetScores}
      />
      
      {/* Mobile Bot Message Box */}
      {gameMode !== "Local" && (
        <div className="md:hidden mt-4 w-auto max-w-sm bg-slate-900/60 backdrop-blur-xl border border-indigo-500/30 rounded-xl py-3 px-5 text-center text-sm font-bold shadow-[0_0_15px_rgba(99,102,241,0.15)] transition-all duration-300">
          <span className={gameMode === "Master" ? "text-red-500" : "text-cyan-400"}>[BOT]</span> 
          <span className="text-white ml-2">{botMessage}</span>
        </div>
      )}

      <Botface 
        botMessage={botMessage} 
        gameMode={gameMode} 
      />

      {/* Pass gameMode to Grid so it can trigger the Bot logic */}
      <Grid 
      key={`${gameMode}-${resetKey}`} // Resets if mode changes OR if resetKey changes
        count={count} 
        setCount={setCount} 
        updateScore={updateScore} 
        gameMode={gameMode} 
        setBotMessage={setBotMessage}
        handleWin={handleWin}
      />

      <ResultModal 
            winner={winner} 
            resetGame={resetGame} 
            gameMode={gameMode} 
        />
    </div>
  )
}

export default game
