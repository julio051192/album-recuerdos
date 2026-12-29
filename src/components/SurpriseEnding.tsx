import { useState } from 'react';
import { Mail, MailOpen, Sparkles, Check } from 'lucide-react';
import { ALBUM_CONFIG } from '../data/album';

interface SurpriseEndingProps {
  onTriggerHearts: () => void;
}

export function SurpriseEnding({ onTriggerHearts }: SurpriseEndingProps) {
  const [letterOpen, setLetterOpen] = useState(false);
  const [claimed, setClaimed] = useState<Record<string, boolean>>({});

  const handleOpenLetter = () => {
    const next = !letterOpen;
    setLetterOpen(next);
    if (next) onTriggerHearts();
  };

  const toggleCoupon = (id: string) => {
    setClaimed((prev) => ({ ...prev, [id]: true }));
    onTriggerHearts();
  };

  return (
    <section className="space-y-8 pt-6">
      {/* Carta Desplegable */}
      <div className="bg-purple-950/60 backdrop-blur-md border border-purple-400/30 rounded-3xl p-6 sm:p-8 text-center space-y-4 shadow-xl">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-500 flex items-center justify-center text-white shadow-lg">
          {letterOpen ? <MailOpen className="w-6 h-6" /> : <Mail className="w-6 h-6" />}
        </div>

        <h2 className="text-xl sm:text-2xl font-black text-white">{ALBUM_CONFIG.finalLetterTitle}</h2>

        {!letterOpen ? (
          <div className="space-y-3">
            <p className="text-xs sm:text-sm text-purple-200 max-w-md mx-auto">
              Hay unas palabras guardadas al final de este álbum especialmente para ti.
            </p>
            <button
              type="button"
              onClick={handleOpenLetter}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 hover:from-purple-400 hover:to-fuchsia-400 text-white font-bold text-sm shadow-lg shadow-fuchsia-900/40 inline-flex items-center gap-2 cursor-pointer transition-transform active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>Abrir Carta Sorpresa</span>
            </button>
          </div>
        ) : (
          <div className="max-w-xl mx-auto bg-[#faf5ff] text-purple-950 rounded-2xl p-6 text-left shadow-xl border border-purple-200 space-y-4">
            <p className="text-sm sm:text-base leading-relaxed whitespace-pre-line font-serif">
              {ALBUM_CONFIG.finalLetterBody}
            </p>
            <div className="text-right font-bold text-purple-700 text-sm">{ALBUM_CONFIG.finalSignature}</div>
          </div>
        )}
      </div>

      {/* Cupones Canjeables */}
      <div className="space-y-4">
        <div className="text-center">
          <h3 className="text-base font-black text-purple-100">🎟️ Cupones Especiales Para Ti</h3>
          <p className="text-xs text-purple-300">Toca cualquiera para guardarlo y canjearlo cuando quieras</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {ALBUM_CONFIG.coupons.map((c) => {
            const isClaimed = Boolean(claimed[c.id]);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => toggleCoupon(c.id)}
                className={`text-left p-5 rounded-2xl border-2 border-dashed transition-all cursor-pointer ${
                  isClaimed
                    ? 'bg-fuchsia-950/60 border-fuchsia-400 shadow-lg shadow-fuchsia-950/40'
                    : 'bg-purple-950/50 border-purple-400/40 hover:border-purple-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{c.emoji}</span>
                  {isClaimed && (
                    <span className="px-2 py-0.5 rounded-full bg-fuchsia-500 text-white text-[10px] font-bold inline-flex items-center gap-1">
                      <Check className="w-3 h-3" /> Canjeado
                    </span>
                  )}
                </div>
                <div className="font-black text-sm text-white">{c.title}</div>
                <div className="text-xs text-purple-200/80 mt-1">{c.description}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
