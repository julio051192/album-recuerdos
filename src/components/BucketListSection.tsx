import React, { useState } from 'react';
import { MapPin, CheckSquare, Square, Ticket, HelpCircle, Upload } from 'lucide-react';
import { ALBUM_CONFIG, AlbumPhoto } from '../data/album';

interface BucketListSectionProps {
  onPhotoClick: (photo: AlbumPhoto) => void;
  onTriggerHearts: () => void;
}

export function BucketListSection({ onPhotoClick, onTriggerHearts }: BucketListSectionProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem('album_bucket_list') || '{}');
    } catch {
      return {};
    }
  });

  const [customPhotos, setCustomPhotos] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem('album_bucket_photos') || '{}');
    } catch {
      return {};
    }
  });

  const handleUploadMystery = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        const dataUrl = ev.target.result;
        setCustomPhotos((prev) => {
          const next = { ...prev, [id]: dataUrl };
          localStorage.setItem('album_bucket_photos', JSON.stringify(next));
          return next;
        });
        onTriggerHearts();
      }
    };
    reader.readAsDataURL(file);
  };

  const togglePlace = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      localStorage.setItem('album_bucket_list', JSON.stringify(next));
      if (next[id]) onTriggerHearts();
      return next;
    });
  };

  return (
    <section className="bg-purple-950/65 backdrop-blur-md border border-purple-400/35 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-950/60 space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-200 text-[11px] font-bold">
          <Ticket className="w-3.5 h-3.5 text-fuchsia-300" />
          <span>Boletos & Aventuras Pendientes</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-white">Lugares por Visitar Juntos 💜</h2>
        <p className="text-xs text-purple-200/85">Toca la casilla para marcar cuando cumplamos cada salida</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {ALBUM_CONFIG.bucketList.map((item) => {
          const isDone = Boolean(checked[item.id]);
          const photoSrc = customPhotos[item.id] || item.imageUrl;
          return (
            <div
              key={item.id}
              className={`rounded-2xl border-2 border-dashed overflow-hidden transition-all flex flex-col ${
                isDone
                  ? 'bg-fuchsia-950/50 border-fuchsia-400 shadow-lg shadow-fuchsia-950/40'
                  : 'bg-[#faf5ff] text-purple-950 border-purple-300 shadow-xl'
              }`}
            >
              {/* Foto del lugar o Tarjeta Incógnita */}
              {photoSrc ? (
                <button
                  type="button"
                  onClick={() =>
                    onPhotoClick({
                      id: item.id,
                      chapter: 'Lugares Pendientes',
                      date: isDone ? '¡Visitado! 💜' : 'Próxima salida ✨',
                      title: item.title,
                      dedication: item.description,
                      imageUrl: photoSrc,
                    })
                  }
                  className="aspect-video w-full overflow-hidden bg-purple-100 cursor-pointer group"
                >
                  <img
                    src={photoSrc}
                    alt={item.title}
                    className="w-full h-full object-contain bg-purple-950/10 group-hover:scale-105 transition-transform duration-500"
                  />
                </button>
              ) : (
                <div className="aspect-video w-full bg-gradient-to-br from-purple-900 via-[#3b0764] to-fuchsia-900 flex flex-col items-center justify-center p-4 text-center text-white relative">
                  <div className="w-14 h-14 rounded-full bg-white/10 border border-fuchsia-300/40 flex items-center justify-center mb-2 shadow-inner">
                    <HelpCircle className="w-8 h-8 text-fuchsia-300 animate-pulse" />
                  </div>
                  <span className="text-xs font-extrabold tracking-wide text-purple-100">
                    Lugar en Incógnita ✨
                  </span>
                  <span className="text-[10px] text-purple-300 mt-0.5">
                    Esperando nuestra próxima foto
                  </span>
                  <label className="mt-2.5 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors">
                    <Upload className="w-3 h-3" />
                    <span>Subir foto</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleUploadMystery(item.id, e)}
                      className="hidden"
                    />
                  </label>
                </div>
              )}

              {/* Boleto / Checklist */}
              <button
                type="button"
                onClick={() => togglePlace(item.id)}
                className="p-4 flex items-start gap-3 text-left cursor-pointer"
              >
                <div className="mt-0.5 flex-shrink-0">
                  {isDone ? (
                    <CheckSquare className="w-5 h-5 text-fuchsia-400" />
                  ) : (
                    <Square className="w-5 h-5 text-purple-600" />
                  )}
                </div>

                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-black text-sm flex items-center gap-1 ${isDone ? 'text-white line-through' : 'text-purple-950'}`}>
                      <MapPin className={`w-3.5 h-3.5 ${isDone ? 'text-fuchsia-300' : 'text-purple-600'}`} />
                      {item.title}
                    </span>
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                        isDone ? 'bg-fuchsia-500 text-white' : 'bg-purple-200 text-purple-800'
                      }`}
                    >
                      {isDone ? '¡Cumplido!' : 'Pendiente'}
                    </span>
                  </div>
                  <p className={`text-xs font-serif italic ${isDone ? 'text-purple-200' : 'text-purple-800/85'}`}>
                    {item.description}
                  </p>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
