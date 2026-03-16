import React from "react";
import { RotateCcw } from "lucide-react";

const Header = ({ count, scores, gameMode, setGameMode, resetScores }) => {
  // Logic to determine turn
  const turn = count % 2 === 0 ? "X" : "O";

  return (
    <div className="flex flex-col items-center">
      <div>
        <a href="/">
        <h1 className="text-center text-5xl m-1 font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">
          Grid <span className="text-white ">O</span>
          <span className="text-white">X</span>
        </h1></a>
        <p className="text-center text-sm py-1 text-gray-400">
          A cool version of traditional tic tac toe
        </p>
      </div>

      {/* Sleek Segmented Game Mode Toggle */}
      <div className="mode mt-4 bg-slate-900/80 border border-indigo-500/30 p-1 rounded-full flex flex-row gap-2 shadow-[0_0_15px_rgba(99,102,241,0.15)] backdrop-blur-md">
        {["Local", "BOT", "Master"].map((mode) => (
          <button
            key={mode}
            onClick={() => setGameMode(mode)}
            className={`px-6 py-1 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300 ${
              gameMode === mode
                ? "bg-indigo-600 text-white shadow-[0_0_12px_rgba(99,102,241,0.6)]"
                : "text-gray-400 hover:text-indigo-300 hover:bg-white/5"
            }`}
          >
            {mode}
          </button>
        ))}
      </div>

      {/* Glassmorphic Scoreboard Card */}
      <div className="scoreboard w-full max-w-md mt-3 bg-slate-900/50 backdrop-blur-xl border border-indigo-500/20 rounded-3xl py-3 px-6 shadow-2xl">
        <div className="flex flex-row justify-between items-center px-4">
          
          {/* Player X */}
          <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${turn === "X" ? "scale-110" : "opacity-50"}`}>
            <div className={`w-12 h-12 flex items-center justify-center text-2xl font-black rounded-xl border-2 ${turn === "X" ? "border-cyan-400 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.4)] bg-cyan-400/10" : "border-slate-700 text-slate-500"}`}>
              X
            </div>
            <span className="text-2xl font-bold text-cyan-400">{scores.x}</span>
          </div>

          {/* VS & Label */}
          <div className="flex flex-col items-center justify-center gap-1 z-10 relative">
            <div className="text-sm font-bold tracking-[0.4em] text-indigo-400/90 uppercase">Score</div>
            <div className="text-sm font-mono text-slate-500 tracking-widest">VS</div>
            <button 
              type="button"
              onClick={resetScores} 
              className="p-1.5 mt-1 text-slate-500 hover:text-cyan-400 hover:-rotate-180 transition-all duration-500 active:scale-90 cursor-pointer rounded-full bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 shadow-md"
              title="Reset Scores"
            >
              <RotateCcw size={14} strokeWidth={2.5} />
            </button>
          </div>

          {/* Player O */}
          <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${turn === "O" ? "scale-110" : "opacity-50"}`}>
            <div className={`w-12 h-12 flex items-center justify-center text-2xl font-black rounded-xl border-2 ${turn === "O" ? "border-pink-500 text-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.4)] bg-pink-500/10" : "border-slate-700 text-slate-500"}`}>
              O
            </div>
            <span className="text-2xl font-bold text-pink-500">{scores.o}</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Header;
