import { useState } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, Sparkles } from 'lucide-react';
import { AlbumPhoto } from '../data/album';

interface BookAlbumProps {
  photos: AlbumPhoto[];
  onPhotoClick: (photo: AlbumPhoto) => void;
}

export function BookAlbum({ photos, onPhotoClick }: BookAlbumProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const current = photos[pageIndex];

  const prev = () => setPageIndex((i) => Math.max(0, i - 1));
  const next = () => setPageIndex((i) => Math.min(photos.length - 1, i + 1));

  if (!current) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-purple-200 px-1">
        <div className="flex items-center gap-1.5 font-bold">
          <BookOpen className="w-4 h-4 text-fuchsia-400" />
          <span>Capítulo: {current.chapter}</span>
        </div>
        <span className="font-mono text-purple-300">
          Página {pageIndex + 1} de {photos.length}
        </span>
      </div>

      {/* Libro Abierto (1 hoja en móvil, 2 hojas lado a lado en escritorio) */}
      <div
        key={current.id}
        className="animate-page-turn bg-gradient-to-br from-[#faf5ff] to-[#f3e8ff] text-purple-950 rounded-3xl shadow-2xl shadow-purple-950/70 border-4 border-purple-300/60 overflow-hidden grid grid-cols-1 md:grid-cols-2"
      >
        {/* Hoja Izquierda: Fotografía */}
        <div className="p-5 sm:p-7 flex flex-col items-center justify-center bg-purple-100/60 border-b md:border-b-0 md:border-r border-purple-200/80">
          <button
            type="button"
            onClick={() => onPhotoClick(current)}
            className="group relative bg-white p-3 pb-8 rounded-xl shadow-xl border border-purple-200 transition-transform hover:scale-[1.02] cursor-pointer w-full max-w-xs"
          >
            <div className="aspect-[3/4] max-h-[400px] w-full overflow-hidden rounded-lg bg-purple-50 flex items-center justify-center">
              <img
                src={current.imageUrl}
                alt={current.title}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="mt-3 text-center font-serif italic text-xs text-purple-700">
              {current.date}
            </div>
          </button>
        </div>

        {/* Hoja Derecha: Dedicatoria */}
        <div className="p-6 sm:p-10 flex flex-col justify-between min-h-[260px] bg-[radial-gradient(circle_at_top_right,_rgba(192,132,252,0.16),_transparent)]">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purple-200/70 text-purple-900 text-[11px] font-bold">
              <Sparkles className="w-3 h-3 text-fuchsia-600" />
              <span>{current.chapter}</span>
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-purple-950 leading-snug">
              {current.title}
            </h3>
            <p className="text-sm sm:text-base text-purple-800/90 leading-relaxed font-serif italic">
              &ldquo;{current.dedication}&rdquo;
            </p>
          </div>

          <div className="pt-6 flex items-center justify-between text-[11px] font-bold text-purple-500">
            <span>Toca la foto para ampliar</span>
            <span>💜</span>
          </div>
        </div>
      </div>

      {/* Controles de Pasar Página */}
      <div className="flex items-center justify-center gap-3 pt-1">
        <button
          type="button"
          onClick={prev}
          disabled={pageIndex === 0}
          className="px-4 py-2.5 rounded-full bg-purple-900/80 hover:bg-purple-800 disabled:opacity-35 border border-purple-400/30 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Anterior</span>
        </button>

        <div className="flex gap-1.5">
          {photos.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPageIndex(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === pageIndex ? 'w-6 bg-fuchsia-400' : 'w-2 bg-purple-600/60 hover:bg-purple-400'
              }`}
              aria-label={`Ir a página ${idx + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          disabled={pageIndex === photos.length - 1}
          className="px-4 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 disabled:opacity-35 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-purple-900/50 transition-all cursor-pointer"
        >
          <span>Siguiente</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
