import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Disc, Wifi, Radio } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'FREQ_MOD_Alpha', artist: 'SIGNAL_LOST', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'SYNTH_Byte_02', artist: 'DEEP_NULL', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
  { id: 3, title: 'BIT_ROAST_09', artist: 'HARD_DRIVE', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
        if (isPlaying) {
            audioRef.current.play().catch(e => console.error("SIGNAL_FAIL", e));
        } else {
            audioRef.current.pause();
        }
    }
  }, [isPlaying, currentTrackIndex]);

  const toggleFeed = () => setIsPlaying(!isPlaying);

  const shiftTrackForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const shiftTrackBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const syncTime = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="w-full max-w-[380px] p-6 border-2 border-glitch-magenta bg-terminal-bg relative crt-flicker">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={syncTime}
        onEnded={shiftTrackForward}
      />
      
      {/* Glitch Overlays */}
      <div className="absolute inset-0 scanlines pointer-events-none opacity-20" />
      <div className="absolute inset-0 noise pointer-events-none" />

      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-glitch-magenta/30 pb-2">
            <div className="flex items-center gap-2 text-glitch-magenta uppercase font-pixel tracking-tighter">
                <Radio size={14} className="animate-pulse" />
                <span>SIGNAL_RECEIVER_v4.2</span>
            </div>
            <Wifi size={14} className="text-glitch-cyan opacity-50" />
        </div>

        <div className="flex gap-6 items-center">
            <motion.div 
                animate={{ rotate: isPlaying ? 360 : 0, scale: isPlaying ? [1, 1.05, 1] : 1 }}
                transition={{ rotate: { duration: 4, repeat: Infinity, ease: "linear" }, scale: { duration: 0.2, repeat: Infinity } }}
                className="w-20 h-20 border-2 border-glitch-cyan flex items-center justify-center p-2 relative shadow-[0_0_15px_rgba(0,255,255,0.3)]"
            >
                <Disc className="text-glitch-cyan w-full h-full opacity-40" />
                <div className="absolute w-4 h-4 bg-glitch-magenta rounded-full mix-blend-screen" />
            </motion.div>

            <div className="flex-1 overflow-hidden font-pixel">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentTrack.id}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="flex flex-col"
                    >
                        <h3 data-text={currentTrack.title} className="text-3xl glitch-text text-glitch-cyan leading-none mb-1">
                            {currentTrack.title}
                        </h3>
                        <p className="text-sm text-glitch-magenta opacity-70">
                            SRCE: {currentTrack.artist}
                        </p>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>

        {/* Data Stream Visualizer */}
        <div className="flex items-end gap-1 h-12 bg-glitch-cyan/5 border border-glitch-cyan/20 p-1">
            {[...Array(24)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{ 
                        height: isPlaying ? [
                            Math.random() * 80 + 10 + '%', 
                            Math.random() * 95 + 5 + '%', 
                            Math.random() * 60 + 20 + '%'
                        ] : '10%' 
                    }}
                    transition={{ duration: 0.3, repeat: Infinity, delay: i * 0.02 }}
                    className="flex-1 bg-glitch-magenta/60 border-t border-glitch-cyan"
                />
            ))}
        </div>

        <div className="space-y-4">
            {/* Progress Array */}
            <div className="relative h-4 bg-glitch-cyan/10 border border-glitch-cyan/30 overflow-hidden">
                <div 
                    className="h-full bg-glitch-cyan shadow-[0_0_10px_rgba(0,255,255,0.5)] transition-all ease-linear"
                    style={{ width: `${progress}%` }}
                />
                <div className="absolute inset-0 flex justify-between px-2 items-center pointer-events-none opacity-40 font-pixel text-[8px]">
                    <span>00:00</span>
                    <span>SYNC_STT</span>
                    <span>03:45</span>
                </div>
            </div>

            <div className="flex items-center justify-center gap-10 py-2">
                <button 
                  onClick={shiftTrackBackward} 
                  className="text-glitch-cyan hover:text-white transition-all transform hover:scale-125"
                >
                    <SkipBack size={32} />
                </button>
                
                <button 
                    onClick={toggleFeed}
                    className={`w-16 h-16 flex items-center justify-center border-4 transform transition-all active:scale-95
                        ${isPlaying ? 'border-glitch-magenta bg-glitch-magenta text-black shadow-[0_0_20px_rgba(255,0,255,0.5)]' : 'border-glitch-cyan text-glitch-cyan hover:bg-glitch-cyan hover:text-black'}
                    `}
                >
                    {isPlaying ? <Pause size={36} fill="black" /> : <Play size={36} fill="currentColor" />}
                </button>

                <button 
                  onClick={shiftTrackForward} 
                  className="text-glitch-cyan hover:text-white transition-all transform hover:scale-125"
                >
                    <SkipForward size={32} />
                </button>
            </div>
        </div>
      </div>

      {/* Decorative Bits */}
      <div className="absolute top-0 right-0 p-1 font-mono text-[8px] opacity-20 flex flex-col items-end">
          <span>TX_BITRATE: 320KBPS</span>
          <span>PKT_LOSS: 0.002%</span>
      </div>
    </div>
  );
}
