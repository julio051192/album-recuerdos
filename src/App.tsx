import { useState } from 'react';
import { BookOpen, Grid, Heart, Sparkles, X } from 'lucide-react';
import { ALBUM_CONFIG, AlbumPhoto } from './data/album';
import { MusicPlayer } from './components/MusicPlayer';
import { BookAlbum } from './components/BookAlbum';
import { PolaroidGallery } from './components/PolaroidGallery';
import { FavoriteMovieSection } from './components/FavoriteMovieSection';
import { BucketListSection } from './components/BucketListSection';
import { SurpriseEnding } from './components/SurpriseEnding';

interface FloatingHeart {
  id: number;
  left: number;
  duration: number;
  size: number;
}

export default function App() {
  const [opened, setOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [viewMode, setViewMode] = useState<'book' | 'gallery'>('book');
  const [lightboxPhoto, setLightboxPhoto] = useState<AlbumPhoto | null>(null);
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);

  const triggerHearts = () => {
    const batch: FloatingHeart[] = Array.from({ length: 18 }).map((_, idx) => ({
      id: Date.now() + idx,
      left: 5 + Math.random() * 90,
      duration: 2.5 + Math.random() * 2.5,
      size: 16 + Math.random() * 18,
    }));
    setHearts((prev) => [...prev, ...batch]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !batch.some((b) => b.id === h.id)));
    }, 5200);
  };

  const handleOpenAlbum = () => {
    setOpened(true);
    setIsPlaying(true);
    triggerHearts();
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_#3b0764_0%,_#1e0b36_45%,_#0f051d_100%)] text-purple-50 relative overflow-x-hidden">
      {/* Lluvia de Corazones */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {hearts.map((h) => (
          <div
            key={h.id}
            className="heart-float fixed -bottom-10 text-fuchsia-400"
            style={{
              left: `${h.left}%`,
              animationDuration: `${h.duration}s`,
              fontSize: `${h.size}px`,
            }}
          >
            💜
          </div>
        ))}
      </div>

      {/* Reproductor de Música Flotante */}
      <MusicPlayer isPlaying={isPlaying} onToggle={() => setIsPlaying((p) => !p)} />

      {!opened ? (
        /* PORTADA */
        <main className="min-h-screen flex items-center justify-center p-4 sm:p-6">
          <div className="max-w-md w-full bg-purple-950/60 backdrop-blur-xl border border-purple-400/30 rounded-[2rem] p-6 sm:p-8 text-center space-y-6 shadow-2xl shadow-purple-950/80">
            <div className="relative mx-auto w-56 h-72 sm:w-64 sm:h-80 rounded-3xl overflow-hidden border-4 border-purple-300/50 shadow-xl shadow-purple-900/60">
              <img
                src={ALBUM_CONFIG.coverPhoto}
                alt="Portada"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/60 via-transparent to-transparent" />
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                {ALBUM_CONFIG.coupleTitle}
              </h1>
              <p className="text-xs sm:text-sm text-purple-200/90 leading-relaxed">
                {ALBUM_CONFIG.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenAlbum}
              className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-purple-600 hover:from-purple-400 hover:to-fuchsia-400 text-white font-black text-sm shadow-xl shadow-fuchsia-950/50 flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>{ALBUM_CONFIG.coverButtonText}</span>
            </button>
          </div>
        </main>
      ) : (
        /* CONTENIDO DEL ÁLBUM */
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 pb-24 space-y-8">
          <header className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-purple-500/25 pb-5">
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-fuchsia-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Álbum Interactivo</span>
              </div>
              <h1 className="text-2xl font-black text-white">{ALBUM_CONFIG.coupleTitle}</h1>
            </div>

            {/* Selector Modo Libro vs Galería Polaroid */}
            <div className="flex bg-purple-950/80 p-1 rounded-full border border-purple-500/30 text-xs font-bold">
              <button
                type="button"
                onClick={() => setViewMode('book')}
                className={`px-4 py-2 rounded-full flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'book'
                    ? 'bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white shadow'
                    : 'text-purple-200 hover:text-white'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Modo Libro</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                className={`px-4 py-2 rounded-full flex items-center gap-1.5 transition-all cursor-pointer ${
                  viewMode === 'gallery'
                    ? 'bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white shadow'
                    : 'text-purple-200 hover:text-white'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Galería Polaroid</span>
              </button>
            </div>
          </header>

          {viewMode === 'book' ? (
            <BookAlbum photos={ALBUM_CONFIG.photos} onPhotoClick={setLightboxPhoto} />
          ) : (
            <PolaroidGallery photos={ALBUM_CONFIG.photos} onPhotoClick={setLightboxPhoto} />
          )}

          <FavoriteMovieSection onPhotoClick={setLightboxPhoto} />

          <BucketListSection onPhotoClick={setLightboxPhoto} onTriggerHearts={triggerHearts} />

          <SurpriseEnding onTriggerHearts={triggerHearts} />
        </main>
      )}

      {/* Visor Lightbox al tocar cualquier foto */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="max-w-lg w-full bg-[#faf5ff] text-purple-950 rounded-3xl p-4 sm:p-5 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-700">{lightboxPhoto.date} • {lightboxPhoto.chapter}</span>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="p-1 rounded-full hover:bg-purple-200 text-purple-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden bg-purple-100 max-h-[65vh]">
              <img src={lightboxPhoto.imageUrl} alt={lightboxPhoto.title} className="w-full h-full object-contain" />
            </div>
            <div className="px-1">
              <h3 className="font-black text-base text-purple-950">{lightboxPhoto.title}</h3>
              <p className="text-sm text-purple-800 font-serif italic mt-1">&ldquo;{lightboxPhoto.dedication}&rdquo;</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
