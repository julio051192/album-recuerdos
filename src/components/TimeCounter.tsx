import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface TimeCounterProps {
  startDate: string;
}

export function TimeCounter({ startDate }: TimeCounterProps) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const start = new Date(startDate).getTime();
  const diff = Math.max(0, now - start);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const boxes = [
    { label: 'Días', value: days },
    { label: 'Horas', value: hours },
    { label: 'Min', value: minutes },
    { label: 'Seg', value: seconds },
  ];

  return (
    <div className="bg-purple-950/60 backdrop-blur-md border border-purple-400/30 rounded-2xl p-3.5 sm:p-4 shadow-lg shadow-purple-950/50">
      <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-purple-200 mb-2.5">
        <Heart className="w-3.5 h-3.5 text-fuchsia-400 fill-fuchsia-400 animate-pulse" />
        <span>Tiempo juntos</span>
      </div>
      <div className="grid grid-cols-4 gap-2 text-center">
        {boxes.map((b) => (
          <div key={b.label} className="bg-purple-900/50 border border-purple-500/25 rounded-xl py-2 px-1">
            <div className="text-lg sm:text-xl font-black text-white tabular-nums leading-none">
              {String(b.value).padStart(2, '0')}
            </div>
            <div className="text-[10px] font-semibold text-purple-300 mt-1">{b.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
