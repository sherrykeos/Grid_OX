import React, { useState, useEffect } from 'react';

const Botface = ({ botMessage, gameMode }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    setDisplayedText("");
    let i = 0;
    const interval = setInterval(() => {
      if (botMessage && i < botMessage.length) {
        setDisplayedText(botMessage.slice(0, i + 1)); // Safer slicing prevents skipped characters
        i++;
      } else {
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, [botMessage]);

  if (gameMode === "Local") return null;

  const isMaster = gameMode === "Master";

  return (
    <div className="hidden md:flex fixed right-10 top-1/2 -translate-y-1/2 flex-col items-center z-40 transition-all duration-500">
      
      {/* Thinking Cloud */}
      <div className="relative mb-6 animate-bounce">
        <div className={`bg-white text-gray-900 p-4 rounded-2xl shadow-2xl max-w-[200px] text-sm font-medium border-2 transition-colors duration-500 ${isMaster ? 'border-red-600' : 'border-indigo-500'}`}>
          {displayedText}
          <div className={`absolute -bottom-2 right-10 w-4 h-4 bg-white border-r-2 border-b-2 rotate-45 transition-colors duration-500 ${isMaster ? 'border-red-600' : 'border-indigo-500'}`}></div>
        </div>
      </div>

      {/* Animated Bot Figure */}
      <div className={`bot-figure ${isMaster ? 'master-active' : ''}`}>
        <div className={`w-24 h-24 rounded-3xl border-4 flex items-center justify-center relative overflow-hidden transition-all duration-500 ${isMaster ? 'bg-gradient-to-br from-indigo-500 to-purple-600 border-red-300 shadow-[0_0_25px_rgba(220,38,38,0.8)]' : 'bg-gradient-to-br from-indigo-500 to-purple-600 border-white shadow-[0_0_20px_rgba(99,102,241,0.6)]'}`}>
          
          {/* Eyes */}
          <div className="flex gap-4">
            <div className={`w-3 h-3 rounded-full animate-pulse transition-all duration-500 ${isMaster ? 'bg-red-500 shadow-[0_0_15px_#ff0000]' : 'bg-cyan-300 shadow-[0_0_10px_#00f3ff]'}`}></div>
            <div className={`w-3 h-3 rounded-full animate-pulse transition-all duration-500 ${isMaster ? 'bg-red-500 shadow-[0_0_15px_#ff0000]' : 'bg-cyan-300 shadow-[0_0_10px_#00f3ff]'}`}></div>
          </div>

          {/* Scanning Line */}
          <div className={`absolute top-0 left-0 w-full h-1 animate-scan transition-colors duration-500 ${isMaster ? 'bg-red-400/60' : 'bg-cyan-400/50'}`}></div>
        </div>
        
        {/* Hovering Base Shadows */}
        <div className="mt-4 w-16 h-2 bg-black/30 rounded-[100%] blur-sm mx-auto animate-shadow"></div>
      </div>
    </div>
  );
};

export default Botface;