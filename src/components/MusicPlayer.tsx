import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music2, Activity } from 'lucide-react';
import { DUMMY_TRACKS } from '../constants';
import { Track } from '../types';
import { motion } from 'motion/react';

const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Audio playback error:', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 selection:bg-[#ff00ff] selection:text-white">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />

      {/* Track Visualization: Brutalist */}
      <div className="relative border-2 border-[#00f2ff] p-4 bg-black overflow-hidden group">
        <div className="absolute top-0 right-0 p-1 text-[6px] font-pixel text-[#ff00ff] bg-black border-l border-b border-[#00f2ff] z-10">
          STREAM_CODE: {currentTrack.id.padStart(4, '0')}
        </div>
        
        <div className="flex gap-4 items-start relative z-10">
          <div className="w-16 h-16 border border-[#ff00ff] flex items-center justify-center bg-[#ff00ff]/5 relative">
            <Music2 
              className="w-8 h-8 text-[#ff00ff] glitch-text" 
            />
            <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#00f2ff]" />
          </div>

          <div className="flex flex-col flex-1 min-w-0">
            <h3 className="text-sm font-pixel text-white truncate mb-1">
              {currentTrack.title.toUpperCase()}
            </h3>
            <p className="text-[10px] text-[#00f2ff] font-bold tracking-widest opacity-80">
              ID: {currentTrack.artist.toUpperCase()}
            </p>
            
            <div className="flex gap-0.5 mt-3 h-8 items-end">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: isPlaying ? [
                      4, 
                      Math.random() * 24 + 4, 
                      Math.random() * 12 + 4, 
                      Math.random() * 32 + 4, 
                      4
                    ] : 4,
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.3 + Math.random() * 0.5,
                    ease: "linear"
                  }}
                  className="flex-1 bg-[#00f2ff]/40"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Transport Controls: Hardware Feel */}
      <div className="flex flex-col gap-4">
        <div className="space-y-1">
          <div className="flex justify-between text-[8px] font-pixel text-[#00f2ff]/60 px-1">
            <span>POS: {Math.floor(audioRef.current?.currentTime || 0)}s</span>
            <span>LEN: {Math.floor(audioRef.current?.duration || 0)}s</span>
          </div>
          <div className="h-4 w-full bg-zinc-950 border border-[#00f2ff]/20 relative overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-[#00f2ff] to-[#ff00ff]"
              style={{ width: `${progress}%` }}
              transition={{ type: "spring", bounce: 0, duration: 0.1 }}
            />
            {/* Tick marks */}
            <div className="absolute inset-0 flex justify-between pointer-events-none">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="w-[1px] h-full bg-white/10" />
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <button className="p-2 border border-[#00f2ff]/20 hover:border-[#00f2ff] transition-colors group">
            <Activity className="w-4 h-4 text-[#00f2ff] opacity-40 group-hover:opacity-100" />
          </button>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={prevTrack}
              className="w-10 h-10 flex items-center justify-center border border-[#00f2ff]/30 hover:bg-[#00f2ff]/10 text-[#00f2ff] transition-all"
            >
              <SkipBack className="w-4 h-4 fill-current" />
            </button>
            
            <button 
              onClick={togglePlay}
              className="w-14 h-14 flex items-center justify-center bg-[#00f2ff] text-black hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,242,255,0.4)]"
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-black" /> : <Play className="w-6 h-6 fill-black ml-1" />}
            </button>
            
            <button 
              onClick={nextTrack}
              className="w-10 h-10 flex items-center justify-center border border-[#00f2ff]/30 hover:bg-[#00f2ff]/10 text-[#00f2ff] transition-all"
            >
              <SkipForward className="w-4 h-4 fill-current" />
            </button>
          </div>

          <button className="p-2 border border-[#00f2ff]/20 hover:border-[#00f2ff] transition-colors group">
            <Volume2 className="w-4 h-4 text-[#00f2ff] opacity-40 group-hover:opacity-100" />
          </button>
        </div>
      </div>
      
      {/* Cryptic Status Bar */}
      <div className="border-t border-[#00f2ff]/10 pt-4 flex justify-between font-mono text-[7px] text-[#ff00ff] opacity-50 uppercase tracking-widest">
        <span>&gt; BUFF: 100%</span>
        <span className="animate-pulse">STREAMING_LIVE</span>
      </div>
    </div>
  );
};

export default MusicPlayer;
