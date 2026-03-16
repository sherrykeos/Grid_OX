import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getNormalMove, getMasterMove } from '../utils/bot';
import { getRandomInsult } from '../utils/insults';

const lineMap = {
    "0,1,2": { x1: "10%", y1: "18%", x2: "90%", y2: "18%" },
    "3,4,5": { x1: "10%", y1: "50%", x2: "90%", y2: "50%" },
    "6,7,8": { x1: "10%", y1: "82%", x2: "90%", y2: "82%" },
    "0,3,6": { x1: "18%", y1: "10%", x2: "18%", y2: "90%" },
    "1,4,7": { x1: "50%", y1: "10%", x2: "50%", y2: "90%" },
    "2,5,8": { x1: "82%", y1: "10%", x2: "82%", y2: "90%" },
    "0,4,8": { x1: "10%", y1: "10%", x2: "90%", y2: "90%" },
    "2,4,6": { x1: "90%", y1: "10%", x2: "10%", y2: "90%" },
};

const Grid = ({ count, setCount, updateScore, gameMode, setBotMessage, handleWin }) => {
    // We use a proper state for the board so React handles the disappearing pieces
    const [board, setBoard] = useState(Array(9).fill(''));
    const [lock, setLock] = useState(false);
    
    // These track the order of indices for each player
    const [xQueue, setXQueue] = useState([]); 
    const [oQueue, setOQueue] = useState([]);
    const [winningCells, setWinningCells] = useState([]);


    useEffect(() => {
        if (!lock && count % 2 !== 0 && gameMode !== "Local") {
            setBotMessage("Analyzing your mistakes...");

            const timer = setTimeout(() => {
                let botIndex;
                if (gameMode === "BOT") botIndex = getNormalMove(board);
                if (gameMode === "Master") botIndex = getMasterMove(board, xQueue, oQueue);
                
                if (botIndex !== undefined) {
                    setBotMessage("Predictable. Try again.");
                    toggel(botIndex);
                }
            }, 800);
            return () => clearTimeout(timer);
        }
    }, [count]);


 const toggel = (index, isBot = false) => {
   if (lock) return;

    // Only block if it's O's turn AND it's NOT the bot calling the function
    if (count % 2 !== 0 && gameMode !== "Local" && !isBot) {
        console.log("Human blocked during bot turn");
        return;
    }
    const currentPlayer = count % 2 === 0 ? "X" : "O";
    const currentQueue = currentPlayer === "X" ? xQueue : oQueue;
    const setQueue = currentPlayer === "X" ? setXQueue : setOQueue;
    
    // 1. Identify if we are clicking our own expiring piece
    const isOldestPiece = currentQueue.length === 3 && currentQueue[0] === index;

    // 2. Block move ONLY if cell is occupied by a "fresh" piece
    if (board[index] !== '' && !isOldestPiece) return;

    // 3. Prepare the new board and queue
    let newBoard = [...board];
    let newQueue = [...currentQueue];

    // 4. Handle the "Vanishing" logic
    if (newQueue.length === 3) {
        const removedIndex = newQueue.shift(); // Remove oldest from queue
        newBoard[removedIndex] = '';           // Clear it from the board
    }

    // 5. Add the NEW move
    newBoard[index] = currentPlayer; // Place current player mark
    newQueue.push(index);            // Add new index to the end of queue

    // 6. Update States
    setBoard(newBoard);
    setQueue(newQueue);
    setCount(count + 1);

    if (currentPlayer === "O") {
        // Check if Bot is about to win (simple logic check)
        setBotMessage(getRandomInsult("playerBlocked"));
    }
};


    // We use useEffect to check for a winner every time the board changes
    useEffect(() => {
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];

        for (let pattern of winPatterns) {
            const [a, b, c] = pattern;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                if (winningCells.length === 0) {
                    setWinningCells(pattern);
                    setLock(true);
                }
                break;
            }
        }
    }, [board]);

    useEffect(() => {
        if (winningCells.length > 0) {
            const timer = setTimeout(() => {
                handleWin(board[winningCells[0]]);
            }, 1200);
            return () => clearTimeout(timer);
        }
    }, [winningCells, handleWin, board]);





    const reset = () => {
        setBoard(Array(9).fill(''));
        setXQueue([]);
        setOQueue([]);
        setCount(0);
        setLock(false);
        setWinningCells([]);
    };


    // Inside Grid component...
useEffect(() => {
    if (!lock && count % 2 !== 0 && gameMode !== "Local") {
        setBotMessage("Analyzing your mistakes...");

        const timer = setTimeout(() => {
            let botIndex;
            if (gameMode === "BOT") botIndex = getNormalMove(board);
            if (gameMode === "Master") botIndex = getMasterMove(board, xQueue, oQueue);
            
            if (botIndex !== undefined) {
                // PASS TRUE HERE to indicate this is a Bot move
                toggel(botIndex, true); 
            }
        }, 800);
        return () => clearTimeout(timer);
    }
}, [count, lock, gameMode]);

    return (
        <div className='flex flex-col items-center'>
            <div className='relative mt-6'>
                <div className='grid grid-cols-3 gap-3 bg-gray-800 p-3 rounded-2xl shadow-2xl'>
                    {board.map((cell, index) => {
                        // Check if this specific cell is the "next to disappear"
                        const isNextX = xQueue.length === 3 && xQueue[0] === index && count % 2 === 0;
                        const isNextO = oQueue.length === 3 && oQueue[0] === index && count % 2 !== 0;
                        const isWinningCell = winningCells.includes(index);
                        
                        return (
                            <div 
                                key={index}
                                className={`
                                    w-24 h-24 bg-gray-900 rounded-xl flex items-center justify-center 
                                    text-5xl font-bold cursor-pointer transition-all duration-300
                                    hover:bg-gray-700
                                    ${cell === 'X' ? 'text-cyan-500' : 'text-pink-500'}
                                    ${ (isNextX || isNextO) && !winningCells.length ? 'opacity-40 animate-pulse scale-90' : 'opacity-100' }
                                    ${ isWinningCell ? 'scale-110 shadow-[inset_0_0_20px_rgba(255,255,255,0.1)] z-10' : '' }
                                `}
                                onClick={() => toggel(index)}
                            >
                                {cell}
                            </div>
                        );
                    })}
                </div>
                {winningCells.length > 0 && (
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" style={{ filter: `drop-shadow(0 0 10px ${board[winningCells[0]] === 'X' ? 'rgba(34, 211, 238, 0.8)' : 'rgba(236, 72, 153, 0.8)'})` }}>
                        <motion.line 
                            x1={lineMap[winningCells.join(',')].x1} 
                            y1={lineMap[winningCells.join(',')].y1} 
                            x2={lineMap[winningCells.join(',')].x2} 
                            y2={lineMap[winningCells.join(',')].y2} 
                            stroke={board[winningCells[0]] === 'X' ? '#22d3ee' : '#ec4899'} 
                            strokeWidth="10" 
                            strokeLinecap="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                        />
                    </svg>
                )}
            </div>

            <button 
                className='bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-3 mt-5 rounded-full text-white font-bold tracking-widest hover:scale-105 active:scale-95 transition-all shadow-lg'
                onClick={reset}
            >
                RESET GAME
            </button>
        </div>
    );
};

export default Grid;