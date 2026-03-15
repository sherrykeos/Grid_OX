import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-8 w-full   bg-transparent backdrop-blur-xl backdrop-saturate-150 border border-[#020617]/10 border-t-white/20 shadow-2xl    py-4 flex items-center justify-center    z-10  rounded-t-4xl pointer-events-auto">
      <div className="text-indigo-200/75 font-mono text-xs md:text-sm tracking-[0.2em] uppercase flex items-center gap-2">
        <span>Crafted with 💜 by</span>
        <span className=" bg-clip-text bg-gradient-to-r from-cyan-200 to-indigo-300 font-black">Sherry</span>
      </div>
    </footer>
  );
};

export default Footer;