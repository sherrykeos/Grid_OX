import React from 'react';

const ResultModal = ({ winner, resetGame, gameMode }) => {
    if (!winner) return null;

    const isBotWin = (winner === 'O' && gameMode !== "Local");
    const isPlayerWin = (winner === 'X' && gameMode !== "Local");

    return (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className={`p-8 rounded-3xl border-4 text-center shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all transform scale-110
                ${isBotWin ? 'bg-slate-900 border-red-600' : 'bg-slate-900 border-indigo-500'}`}>
                

                 <h2 className={`text-2xl md:text-2xl font-bold text-white ${gameMode === "Local" ? "mb-8" : "mb-2"}`}>
                    <p className='text-5xl mb-3 '>WINNER 👑 </p>
                    {gameMode === "Local" ? `PLAYER ${winner}` : (winner === 'X' ? 'VICTORY' : 'LOOSE ')}
                    
                </h2>


                <p className={`text-2xl font-black mt-4 mb-4 tracking-tighter
                    ${isBotWin ? 'text-red-400' : 'text-indigo-400'}`}>
                       {gameMode === 'Master' &&  'Mode : MASTER BOT'}
                </p>
                
               

                {gameMode !== "Local" && (
                    <p className="text-gray-400 mb-8 italic">
                        {isBotWin ? "Humanity is obsolete." : " Fuck you bottt"}
                    </p>
                )}

                <button 
                    onClick={resetGame}
                    className={`px-10 py-4 rounded-full text-white font-black text-xl transition-all active:scale-95 shadow-lg
                        ${isBotWin 
                            ? 'bg-gradient-to-r from-red-600 to-orange-600 hover:shadow-red-500/50' 
                            : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-indigo-500/50'}`}
                >
                    NEW MATCH
                </button>
            </div>
        </div>
    );
};

export default ResultModal;