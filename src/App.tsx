import React from 'react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-terminal overflow-hidden flex flex-col relative screen-tear">
      {/* Static Noise Overlay */}
      <div className="absolute inset-0 bg-noise pointer-events-none z-50 mix-blend-screen opacity-50" />
      
      {/* Scanlines */}
      <div className="absolute inset-0 pointer-events-none z-40 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]" />

      {/* Header */}
      <header className="w-full p-6 flex justify-center items-center z-10 border-b-4 border-[#FF00FF]">
        <h1 
          className="text-3xl md:text-5xl font-pixel text-[#00FFFF] glitch-text uppercase tracking-tighter" 
          data-text="SYS.OP//SNAKE"
        >
          SYS.OP//SNAKE
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 p-4 md:p-8 z-10 w-full max-w-7xl mx-auto">
        
        {/* Left/Top: Music Player */}
        <div className="w-full lg:w-1/3 flex justify-center lg:justify-end order-2 lg:order-1">
          <MusicPlayer />
        </div>

        {/* Center/Right: Snake Game */}
        <div className="w-full lg:w-2/3 flex justify-center lg:justify-start order-1 lg:order-2">
          <SnakeGame />
        </div>

      </main>

      {/* Footer */}
      <footer className="w-full p-4 text-center text-[#FF00FF] font-pixel text-[10px] md:text-xs z-10 border-t-4 border-[#00FFFF]">
        STATUS: ONLINE // CONNECTION: UNSTABLE // END_OF_LINE
      </footer>
    </div>
  );
}
