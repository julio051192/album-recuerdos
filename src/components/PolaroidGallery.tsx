import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { AlbumPhoto } from '../data/album';

interface PolaroidGalleryProps {
  photos: AlbumPhoto[];
  onPhotoClick: (photo: AlbumPhoto) => void;
}

export function PolaroidGallery({ photos, onPhotoClick }: PolaroidGalleryProps) {
  const chapters = ['Todos', ...Array.from(new Set(photos.map((p) => p.chapter)))];
  const [selectedChapter, setSelectedChapter] = useState('Todos');

  const visible = selectedChapter === 'Todos' ? photos : photos.filter((p) => p.chapter === selectedChapter);

  return (
    <div className="space-y-6">
      {/* Filtro por Capítulos */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {chapters.map((ch) => (
          <button
            key={ch}
            type="button"
            onClick={() => setSelectedChapter(ch)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedChapter === ch
                ? 'bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white shadow-md'
                : 'bg-purple-950/60 border border-purple-500/30 text-purple-200 hover:bg-purple-900/60'
            }`}
          >
            {ch}
          </button>
        ))}
      </div>

      {/* Línea de Tiempo / Tarjetas Polaroid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((p) => (
          <div
            key={p.id}
            onClick={() => onPhotoClick(p)}
            className={`group bg-[#faf5ff] text-purple-950 p-3.5 pb-5 rounded-2xl shadow-xl shadow-purple-950/60 border border-purple-200 cursor-pointer transition-all hover:rotate-0 hover:scale-[1.03] ${p.rotation || ''}`}
          >
            <div className="aspect-[3/4] overflow-hidden rounded-xl bg-purple-50 flex items-center justify-center">
              <img
                src={p.imageUrl}
                alt={p.title}
                loading="lazy"
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="mt-3 space-y-1 px-1">
              <div className="flex items-center justify-between text-[10px] font-bold text-purple-600">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {p.date}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">{p.chapter}</span>
              </div>
              <h3 className="font-black text-sm text-purple-950">{p.title}</h3>
              <p className="text-xs text-purple-800/80 font-serif italic line-clamp-2">&ldquo;{p.dedication}&rdquo;</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
