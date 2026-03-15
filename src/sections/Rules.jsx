import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Infinity, AlertTriangle, Cpu } from 'lucide-react';

const Rules = () => {
  // Mock sequence for Live Logic Preview to simulate the 3-piece vanishing rule
  const [step, setStep] = useState(0);
  const ghostSequences = [
    ['X', '', 'O', 'X', 'O', '', 'X', '', 'O'], 
    ['', '', 'O', 'X', 'O', '', 'X', 'X', 'O'], // Bottom X appears, top X vanishes
    ['', 'O', '', 'X', 'O', '', 'X', 'X', 'O'], // Top O appears, middle O vanishes
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((s) => (s + 1) % ghostSequences.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="rules" className="relative w-full min-h-screen bg-transparent text-white py-10 px-4 md:px-10 md:py-2 font-mono flex flex-col items-center border-t md:border-none border-indigo-500/20 pointer-events-none">
      
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8 md:mb-1"
      >
        <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500 mb-4 tracking-tighter uppercase">
          System Protocols
        </h2>
        <p className="text-indigo-300/80 text-xs max-w-2xl mx-auto tracking-widest md:text-lg">
          Standard Tic-Tac-Toe is obsolete <br/>Engage with the new parameters
        </p>
      </motion.div>

      <div className='flex flex-col md:flex-row md:w-[80%] justify-center items-center'>

      <div className=" max-w-5xl w-full z-10 justify-center items-center flex flex-col pointer-events-auto">
        {/* Card 1 */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card p-8 flex flex-col items-start rounded-xl shadow-2xl relative overflow-hidden group hover:border-indigo-500/50 transition-colors "
        >
          <Infinity className="text-cyan-400 mb-4 w-15 h-15 group-hover:scale-110 transition-transform" />
          <h3 className="text-xl md:text-2xl font-bold mb-1 text-indigo-300 uppercase tracking-wider">The Temporal Loop</h3>
          <p className="text-gray-400 leading-relaxed text-sm md:w-[70%]">
           You can only have 3 pieces on the board. When you place your 4th piece, your first one disappears. Think ahead!
          </p>
        </motion.div>

        {/* Card 2 */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-8 flex flex-col items-start rounded-xl shadow-2xl relative overflow-hidden group hover:border-pink-500/50 transition-colors"
        >
          <AlertTriangle className="text-pink-500 mb-4 w-15 h-15 group-hover:scale-110 transition-transform" />
          <h3 className="text-xl md:text-2xl font-bold mb-1 text-indigo-300 uppercase tracking-wider ">The Warning Pulse</h3>
          <p className="text-gray-400 leading-relaxed text-sm w-auto md:w-[70%]">
            When a piece is about to disappear, it will start to blink and fade. Watch the board closely so you don't lose a winning line by surprise!
          </p>
        </motion.div>

        {/* Card 3 */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-card p-8 flex flex-col items-start rounded-xl shadow-2xl relative overflow-hidden group hover:border-indigo-500/50 transition-colors"
        >
          <Cpu className="text-indigo-500 mb-4 w-15 h-15 group-hover:scale-110 transition-transform" />
          <h3 className="text-xl md:text-2xl font-bold mb-1 text-indigo-300 uppercase tracking-wider">The Master AI</h3>
          <p className="text-gray-400 leading-relaxed text-sm md:w-[70%]">
           The Master Bot is designed to never make a mistake. It calculates every possible future move. To beat it, you have to use the vanishing pieces to trick it into a trap it can't escape.
          </p>
        </motion.div>
      </div>

      {/* Live Logic Preview */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-8 md:mt-2 flex flex-col items-center w-full max-w-md pointer-events-auto"
      >
        <h3 className="text-lg md:text-xl font-bold mb-8 text-indigo-400 tracking-[0.2em] uppercase">Live Logic Preview</h3>
        <div className="grid grid-cols-3 gap-2 p-3 bg-[#020617] rounded-xl border border-indigo-500/30 backdrop-blur-md shadow-[0_0_30px_rgba(99,102,241,0.15)]">
          {ghostSequences[step].map((cell, idx) => (
            <div 
              key={idx} 
              className={`w-20 h-20 md:w-30 md:h-30 bg-slate-900/80 rounded-lg flex items-center justify-center text-4xl font-black transition-all duration-700 
                ${cell === 'X' ? 'text-cyan-400 shadow-[inset_0_0_15px_rgba(34,211,238,0.2)]' : 'text-pink-500 shadow-[inset_0_0_15px_rgba(236,72,153,0.2)]'}
                ${cell === '' ? 'opacity-0 scale-75' : 'opacity-100 scale-100'}
              `}
            >
              {cell}
            </div>
          ))}
        </div>
      </motion.div>
      </div>
    </div>
  )
}

export default Rules
