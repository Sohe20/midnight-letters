
import { useEffect, useRef, useState } from 'react';

function MusicToggle() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);

  const startMusic = async () => {
    const audio = audioRef.current;

    if (!audio || !audio.paused) return;

    try {
      audio.volume = volume;
      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      console.error('Music playback failed:', error);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      await startMusic();
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    window.startMidnightMusic = startMusic;

    return () => {
      delete window.startMidnightMusic;
    };
  }, [volume]);

  return (
    <div className="music-player">
      <audio
        ref={audioRef}
        src="/audio/midnight-ambient.mp3"
        loop
        preload="auto"
        onEnded={() => setIsPlaying(false)}
      />

      <button
        type="button"
        className={`music-button ${isPlaying ? 'playing' : ''}`}
        onClick={toggleMusic}
      >
        <span className="music-icon">
          {isPlaying ? 'Ⅱ' : '♫'}
        </span>
      </button>

      <div className="music-info">
        <span className="music-label">
          {isPlaying ? 'NOW PLAYING' : 'PLAY MUSIC'}
        </span>

        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(event) => setVolume(Number(event.target.value))}
        />
      </div>
    </div>
  );
}

export default MusicToggle;
