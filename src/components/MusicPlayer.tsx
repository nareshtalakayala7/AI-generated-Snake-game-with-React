import React, { useState, useEffect, useRef } from 'react';

const TRACKS = [
  { id: 1, title: 'DATA_STREAM_01.WAV', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'VOID_RESONANCE.WAV', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'STATIC_LULLABY.WAV', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((e) => console.error("ERR_AUDIO:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const currentTrack = TRACKS[currentTrackIndex];

  return (
    <div className="bg-black border-4 border-[#00FFFF] p-6 w-full max-w-md mx-auto flex flex-col items-center gap-6 relative">
      {/* Glitch accents */}
      <div className="absolute -top-2 -left-2 w-4 h-4 bg-[#FF00FF]" />
      <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-[#FF00FF]" />

      <div className="text-center w-full border-b-2 border-[#FF00FF] pb-4">
        <h2 className="text-[#FF00FF] font-pixel text-[10px] uppercase tracking-widest mb-2">AUDIO_SUBSYSTEM</h2>
        <div 
          className="text-[#00FFFF] font-terminal text-3xl truncate w-full px-4 glitch-text"
          data-text={currentTrack.title}
        >
          {currentTrack.title}
        </div>
      </div>

      <audio ref={audioRef} src={currentTrack.url} onEnded={() => setCurrentTrackIndex((p) => (p + 1) % TRACKS.length)} preload="auto" />

      <div className="flex items-center justify-center gap-4 w-full font-pixel text-xs">
        <button
          onClick={() => { setCurrentTrackIndex((p) => (p - 1 + TRACKS.length) % TRACKS.length); setIsPlaying(true); }}
          className="text-[#00FFFF] hover:text-black hover:bg-[#00FFFF] border-2 border-[#00FFFF] px-3 py-2 transition-none"
        >
          [PREV]
        </button>
        
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="text-[#FF00FF] hover:text-black hover:bg-[#FF00FF] border-2 border-[#FF00FF] px-4 py-2 transition-none"
        >
          {isPlaying ? '[HALT]' : '[EXEC]'}
        </button>
        
        <button
          onClick={() => { setCurrentTrackIndex((p) => (p + 1) % TRACKS.length); setIsPlaying(true); }}
          className="text-[#00FFFF] hover:text-black hover:bg-[#00FFFF] border-2 border-[#00FFFF] px-3 py-2 transition-none"
        >
          [NEXT]
        </button>
      </div>

      <div className="w-full flex justify-between items-center mt-2 px-2 border-t-2 border-[#FF00FF] pt-4">
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`w-3 h-3 ${i === currentTrackIndex ? 'bg-[#FF00FF]' : 'border border-[#00FFFF]'}`}
            />
          ))}
        </div>
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="text-[#00FFFF] font-pixel text-[10px] hover:bg-[#00FFFF] hover:text-black px-2 py-1 border border-[#00FFFF] transition-none"
        >
          {isMuted ? 'VOL: 0%' : 'VOL: 100%'}
        </button>
      </div>
    </div>
  );
}
