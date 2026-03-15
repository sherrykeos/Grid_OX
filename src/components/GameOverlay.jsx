import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const GameOverlay = ({ children, onClose }) => {
  
  // Prevent scrolling on the background landing page when the modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-0 md:p-6">
      
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-xl cursor-pointer"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ type: "spring", duration: 0.6, bounce: 0.3 }}
        className="relative z-10 w-full h-full md:w-[95vw] md:h-[95vh] max-w-[1400px] glass-modal rounded-none md:rounded-3xl border border-indigo-500/30 overflow-hidden flex flex-col"
      >
        {/* Close Trigger Icon */}
        <button onClick={onClose} className="absolute top-6 right-6 z-[9999] p-2 text-gray-400 hover:text-red-500 hover:rotate-90 hover:drop-shadow-[0_0_12px_rgba(239,68,68,0.9)] transition-all duration-300 rounded-full bg-slate-900/50 md:bg-transparent backdrop-blur-md md:backdrop-blur-none">
          <X size={36} strokeWidth={2.5} />
        </button>

        {/* Render the Game Component inside */}
        <div className="flex-1 w-full h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

export default GameOverlay;