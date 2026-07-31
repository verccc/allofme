import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react';

export default function AudioPlayer({ musicUrl }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);
  const [embedUrl, setEmbedUrl] = useState('');
  const [isYoutube, setIsYoutube] = useState(false);

  useEffect(() => {
    if (!musicUrl) return;

    if (musicUrl.includes('youtube.com') || musicUrl.includes('youtu.be')) {
      setIsYoutube(true);
      let videoId = '';
      if (musicUrl.includes('v=')) {
        videoId = musicUrl.split('v=')[1]?.split('&')[0];
      } else if (musicUrl.includes('youtu.be/')) {
        videoId = musicUrl.split('youtu.be/')[1]?.split('?')[0];
      }
      if (videoId) {
        setEmbedUrl(`https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}&controls=0`);
        setIsPlaying(true);
      }
    } else {
      setIsYoutube(false);
    }
  }, [musicUrl]);

  const togglePlay = () => {
    if (!audioRef.current && !isYoutube) return;
    if (isYoutube) {
      setIsPlaying(!isPlaying);
      return;
    }

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  if (!musicUrl) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Hidden Audio Element for direct mp3 links */}
      {!isYoutube && (
        <audio
          ref={audioRef}
          src={musicUrl}
          loop
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      )}

      {/* Hidden iframe for YouTube background audio */}
      {isYoutube && isPlaying && embedUrl && (
        <div className="hidden">
          <iframe
            src={embedUrl}
            title="Trilha Sonora"
            allow="autoplay"
          />
        </div>
      )}

      {/* Floating Interactive Music Controller Pill */}
      <div className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-slate-900/90 border border-rose-500/40 backdrop-blur-xl shadow-[0_0_25px_rgba(244,63,94,0.3)] transition-all duration-300 hover:scale-105">
        <button
          onClick={togglePlay}
          className="w-9 h-9 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 flex items-center justify-center text-white shadow-lg hover:brightness-110 transition-all"
          title={isPlaying ? 'Pausar Trilha' : 'Tocar Trilha'}
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
        </button>

        <div className="flex items-center gap-2">
          <Music className={`w-4 h-4 ${isPlaying ? 'text-rose-400 animate-pulse' : 'text-slate-400'}`} />
          <span className="text-xs font-semibold text-rose-100 max-w-[120px] md:max-w-[160px] truncate">
            Nossa Música
          </span>

          {/* Equalizer animation bar when playing */}
          {isPlaying && (
            <div className="flex items-end gap-0.5 h-3 ml-1">
              <span className="w-0.5 h-full bg-rose-400 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-0.5 h-2/3 bg-pink-400 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-0.5 h-full bg-rose-300 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          )}
        </div>

        {!isYoutube && (
          <button
            onClick={toggleMute}
            className="text-slate-400 hover:text-rose-300 ml-1 transition-colors"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        )}
      </div>
    </div>
  );
}
