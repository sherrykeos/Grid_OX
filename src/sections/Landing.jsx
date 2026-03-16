import React from "react";
import { motion } from "framer-motion";

const Landing = ({ onPlayClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative w-full min-h-screen flex flex-col overflow-hidden bg-transparent font-mono pointer-events-none"
    >
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen pointer-events-none pb-20">
        <h1 className="text-center text-7xl md:text-9xl m-4 font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 via-indigo-600 to-purple-600 glitch-text tracking-tighter">
          GRID<span className="text-white ml-8">O</span>
          <span className="text-pink-500 ml-2">X</span>
        </h1>
        <p className="w-full text-indigo-200/80 text-center p-5 tracking-[0.1em] md:tracking-[0.4em] uppercase text-sm md:text-lg font-bold">
          The dynamic evolution of Tic-Tac-Toe
        </p>
        <p className="w-[90%] text-indigo-200/80 text-center p-2 text-xs md:text-sm md:w-[50%] ">
          a dynamic twist on Tic-Tac-Toe where players are limited to just three
          pieces. When you place your 4th mark, your 1st one vanishes, forcing
          you to strategize around a constantly shifting board to outsmart your
          opponent or the "Master" AI.
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12 pointer-events-auto">
          <button
            onClick={onPlayClick}
            className="bg-indigo-600/90 px-10 py-4 border border-indigo-800 text-white font-bold text-lg tracking-[0.2em] btn-glow uppercase relative overflow-hidden group rounded-2xl hover:scale-105 transform transition-all duration-300 ease-out cursor-pointer"
          >
            <span className="relative z-10">Let's Play</span>
            <div className="absolute inset-0 h-full w-0 bg-indigo-800 transition-all duration-300 ease-out group-hover:w-full "></div>
          </button>
          <a
            href="#rules"
            className="border-2 border-indigo-500/50 px-10 py-4 text-indigo-400 font-bold text-lg tracking-[0.2em] hover:bg-indigo-500/10 transition-colors uppercase backdrop-blur-sm rounded-2xl hover:scale-105 transform transition-all duration-300 ease-out"
          >
            READ MORE ⬇
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default Landing;
