import Landing from "./sections/Landing";
import Game from "./sections/Game";
import Rules from "./sections/Rules";
import GameOverlay from "./components/GameOverlay";
import Footer from "./sections/Footer";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Squares from "./components/Squares";

const App = () => {
  const [isGameOpen, setIsGameOpen] = useState(false);

  return (
    <div className="bg-[#020617] flex flex-col items-center relative min-h-screen">
      
      {/* Fixed Background Layer */}
      <div className="fixed inset-0 z-0">
        <Squares
          speed={0.5}
          squareSize={40}
          direction="diagonal"
          hoverFillColor="#222"
          borderColor="#271E37"
          hoverColor="#222222"
          size={23}
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full flex flex-col items-center pointer-events-none">
        <Landing onPlayClick={() => setIsGameOpen(true)} />
        <Rules />
        <Footer />
      </div>

      <AnimatePresence>
        {isGameOpen && (
          <GameOverlay onClose={() => setIsGameOpen(false)}>
            <Game />
          </GameOverlay>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
