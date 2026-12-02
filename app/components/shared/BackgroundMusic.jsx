import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import settings from '../../data/settings.json';

const { autoplay = true, loop = true, volume = 100 } = settings.music ?? {};

const BackgroundMusic = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    audioRef.current.volume = Math.min(1, Math.max(0, volume / 100));
    if (!autoplay) return undefined;
    let active = true;
    audioRef.current.play().catch((error) => {
      if (active) {
        setMessage(error.name === 'NotAllowedError'
          ? 'Autoplay blocked. Click to play.'
          : 'Music could not be played.');
      }
    });
    return () => { active = false; };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    audio.play().catch((error) => {
      setMessage(error.name === 'NotAllowedError'
        ? 'Playback blocked by your browser.'
        : 'Music could not be played.');
    });
  };

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2">
      <audio
        ref={audioRef}
        src="/Music/ost.mp3"
        loop={loop}
        preload={autoplay ? 'auto' : 'none'}
        onPlay={() => { setIsPlaying(true); setMessage(''); }}
        onPause={() => setIsPlaying(false)}
        onError={() => setMessage('Music could not be loaded.')}
      />
      {message && (
        <span role="status" className="rounded-lg bg-[var(--t-s1)]/95 border border-orange-500/30 px-3 py-2 text-xs text-amber-100">
          {message}
        </span>
      )}
      <button
        type="button"
        onClick={toggleMusic}
        className="inline-flex items-center gap-2 rounded-xl bg-[var(--t-s1)]/95 border border-orange-500/30 px-4 py-3 text-xs font-rajdhani font-bold tracking-widest text-amber-100 hover:border-amber-400 transition-colors cursor-pointer"
      >
        {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        {isPlaying ? 'PAUSE MUSIC' : 'PLAY MUSIC'}
      </button>
    </div>
  );
};

export default BackgroundMusic;
