import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX, Minus, Plus } from 'lucide-react';
import { ALBUM_CONFIG } from '../data/album';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export function MusicPlayer({ isPlaying, onToggle }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const sourceConnectedRef = useRef(false);

  const [volume, setVolume] = useState(0.2);
  const [muted, setMuted] = useState(false);

  // Conectar <audio> a GainNode (funciona también en móviles/iOS donde audio.volume es ignorado)
  const ensureAudioGraph = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const gain = ctx.createGain();
        gain.gain.value = muted ? 0 : volume;
        gain.connect(ctx.destination);
        audioCtxRef.current = ctx;
        gainNodeRef.current = gain;
      }
    }

    if (audioCtxRef.current && gainNodeRef.current && !sourceConnectedRef.current) {
      try {
        const source = audioCtxRef.current.createMediaElementSource(audio);
        source.connect(gainNodeRef.current);
        sourceConnectedRef.current = true;
      } catch {
        // Fallback si ya estaba conectado
      }
    }

    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
  };

  useEffect(() => {
    const effective = muted ? 0 : volume;
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(effective, audioCtxRef.current.currentTime);
    }
    if (audioRef.current) {
      audioRef.current.volume = effective;
      audioRef.current.muted = muted || effective === 0;
    }
  }, [volume, muted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      ensureAudioGraph();
      const effective = muted ? 0 : volume;
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.setValueAtTime(effective, audioCtxRef.current.currentTime);
      }
      audio.volume = effective;
      audio.muted = muted || effective === 0;
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  const effectiveVol = muted ? 0 : volume;

  const adjustVolume = (delta: number) => {
    ensureAudioGraph();
    setMuted(false);
    setVolume((v) => Math.min(1, Math.max(0, Number((v + delta).toFixed(2)))));
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      <audio ref={audioRef} src={ALBUM_CONFIG.songUrl} loop preload="auto" />

      <div className="flex items-center gap-2 bg-purple-950/90 backdrop-blur-md border border-purple-400/40 rounded-full p-1.5 pl-3 pr-2 shadow-xl shadow-purple-950/60 text-white">
        {/* Botón Play / Pause */}
        <button
          type="button"
          onClick={() => {
            ensureAudioGraph();
            onToggle();
          }}
          className="flex items-center gap-2 cursor-pointer"
          title={isPlaying ? 'Pausar música' : 'Reproducir música'}
        >
          <div
            className={`w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-fuchsia-400 flex items-center justify-center flex-shrink-0 ${
              isPlaying ? 'animate-spin' : ''
            }`}
            style={{ animationDuration: '4s' }}
          >
            <Music className="w-4 h-4 text-white" />
          </div>
          <div className="text-left hidden sm:block mr-1">
            <div className="text-[11px] font-bold leading-tight">{ALBUM_CONFIG.songTitle}</div>
            <div className="text-[9px] text-purple-200">{isPlaying ? 'Reproduciendo...' : 'Pausado'}</div>
          </div>
          <div className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors">
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </div>
        </button>

        {/* Separador */}
        <div className="h-5 w-[1px] bg-purple-400/30 mx-0.5" />

        {/* Controles de Volumen (Subir / Bajar / Silenciar) */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              ensureAudioGraph();
              setMuted((m) => !m);
            }}
            className="p-1 rounded-full hover:bg-white/15 text-purple-200 hover:text-white cursor-pointer"
            title={muted || effectiveVol === 0 ? 'Activar sonido' : 'Silenciar'}
          >
            {muted || effectiveVol === 0 ? (
              <VolumeX className="w-4 h-4 text-rose-300" />
            ) : (
              <Volume2 className="w-4 h-4 text-fuchsia-300" />
            )}
          </button>

          <button
            type="button"
            onClick={() => adjustVolume(-0.1)}
            className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
            title="Bajar volumen"
          >
            <Minus className="w-3 h-3" />
          </button>

          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={effectiveVol}
            onChange={(e) => {
              ensureAudioGraph();
              setMuted(false);
              setVolume(Number(e.target.value));
            }}
            aria-label="Control de volumen"
            className="w-16 sm:w-20 accent-fuchsia-400 cursor-pointer h-1.5 bg-purple-800 rounded-lg"
          />

          <button
            type="button"
            onClick={() => adjustVolume(0.1)}
            className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
            title="Subir volumen"
          >
            <Plus className="w-3 h-3" />
          </button>

          <span className="text-[10px] font-mono text-purple-200 w-7 text-right">
            {Math.round(effectiveVol * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
}
