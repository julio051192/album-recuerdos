import { Film, Sparkles } from 'lucide-react';
import { ALBUM_CONFIG, AlbumPhoto } from '../data/album';

interface FavoriteMovieSectionProps {
  onPhotoClick: (photo: AlbumPhoto) => void;
}

export function FavoriteMovieSection({ onPhotoClick }: FavoriteMovieSectionProps) {
  const { favoriteMovie } = ALBUM_CONFIG;

  return (
    <section className="bg-purple-950/70 backdrop-blur-md border border-purple-400/35 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-950/60 space-y-6">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/40 text-fuchsia-200 text-[11px] font-bold">
          <Film className="w-3.5 h-3.5" />
          <span>{favoriteMovie.badge}</span>
        </div>

        <h2 className="text-xl sm:text-2xl font-black text-white flex items-center justify-center gap-2">
          <span>{favoriteMovie.title}</span>
          <Sparkles className="w-5 h-5 text-fuchsia-400" />
        </h2>
        <p className="text-sm font-bold text-purple-200">{favoriteMovie.movieName}</p>
        <p className="text-xs sm:text-sm text-purple-200/85 max-w-2xl mx-auto font-serif italic leading-relaxed">
          &ldquo;{favoriteMovie.dedication}&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {favoriteMovie.photos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => onPhotoClick(photo)}
            className="group text-left bg-[#faf5ff] text-purple-950 p-3 pb-4 rounded-2xl shadow-xl border border-purple-200 hover:scale-[1.02] transition-all cursor-pointer"
          >
            <div className="aspect-video w-full overflow-hidden rounded-xl bg-purple-950/10 flex items-center justify-center">
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="mt-3 px-1">
              <div className="text-[10px] font-bold text-purple-600">{photo.date}</div>
              <div className="font-black text-sm text-purple-950">{photo.title}</div>
              <div className="text-xs text-purple-800/80 font-serif italic mt-0.5">{photo.dedication}</div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
