import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  { id: 'TRK_01', title: 'Neon Pulse', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', artist: 'AI Articulations' },
  { id: 'TRK_02', title: 'Synthetic Dreams', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', artist: 'Data Stream' },
  { id: 'TRK_03', title: 'Cybernetic Flow', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3', artist: 'Digital Echoes' },
];

export default function AudioCore() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100 || 0);
    }
  };

  const handleEnded = () => nextTrack();

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div id="audio-core-container" className="flex flex-col h-full gap-4 relative">
      <audio
        id="audio-element"
        ref={audioRef}
        src={TRACKS[currentTrack].url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        crossOrigin="anonymous"
      />

      {/* Playlist */}
      <div id="playlist-container" className="flex flex-col gap-2 flex-1">
        {TRACKS.map((track, i) => (
          <motion.div 
             id={`track-item-${track.id}`}
             key={track.id} 
             whileHover={{ scale: 1.02 }}
             whileTap={{ scale: 0.98 }}
             onClick={() => { setCurrentTrack(i); setIsPlaying(true); }}
             className={`p-3 rounded-lg cursor-pointer transition-colors flex items-center gap-3 ${
               i === currentTrack 
                 ? 'bg-[rgba(0,243,255,0.1)] border border-[rgba(0,243,255,0.2)]' 
                 : 'border border-transparent hover:bg-glass-border'
             }`}
          >
             <div id={`track-index-${track.id}`} className="w-8 h-8 shrink-0 bg-[#1a1a2a] rounded flex items-center justify-center text-xs text-neon-cyan">
               {(i + 1).toString().padStart(2, '0')}
             </div>
             <div id={`track-info-${track.id}`} className="flex-1 overflow-hidden">
                <div id={`track-title-${track.id}`} className="text-[13px] font-semibold mb-[2px] truncate">{track.title}</div>
                <div id={`track-artist-${track.id}`} className="text-[11px] text-text-dim truncate">{track.artist}</div>
             </div>
          </motion.div>
        ))}
      </div>

      <div id="audio-controls-section" className="mt-auto flex flex-col gap-5 pt-4">
        {/* Progress Bar */}
        <div id="progress-bar-container" className="flex flex-col gap-2">
          <div id="progress-bar-track" className="h-1 w-full bg-[#222] rounded-full relative overflow-hidden cursor-crosshair border border-glass-border">
            <div
              id="progress-bar-fill"
              className="absolute top-0 left-0 h-full bg-neon-cyan shadow-[0_0_10px_var(--color-neon-cyan)] transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div id="progress-time-info" className="flex justify-between text-[10px] text-text-dim font-mono">
             <span id="progress-current">{Math.floor(progress)}%</span>
             <span id="progress-total">100%</span>
          </div>
        </div>

        {/* Controls */}
        <div id="playback-controls" className="flex justify-center items-center gap-6">
          <button id="btn-prev-track" onClick={prevTrack} className="w-10 h-10 rounded-full border border-glass-border flex items-center justify-center text-text-main cursor-pointer hover:bg-glass-border transition-colors">
            <SkipBack size={18} />
          </button>
          <motion.button
            id="btn-play-pause"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 rounded-full bg-text-main text-bg flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
          >
            {isPlaying ? <Pause className="fill-current" size={24} /> : <Play className="fill-current ml-1" size={24} /> }
          </motion.button>
          <button id="btn-next-track" onClick={nextTrack} className="w-10 h-10 rounded-full border border-glass-border flex items-center justify-center text-text-main cursor-pointer hover:bg-glass-border transition-colors">
            <SkipForward size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
