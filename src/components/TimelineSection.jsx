import React from 'react';
import { Heart, Calendar } from 'lucide-react';

export default function TimelineSection({ timeline }) {
  if (!timeline || timeline.length === 0) return null;

  return (
    <div className="w-full max-w-4xl mx-auto my-16 px-4">
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-rose-500/10 border border-rose-500/20 text-rose-300">
          <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" /> Nossa História de Amor
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 font-serif">
          Linha do Tempo
        </h2>
        <p className="text-slate-400 text-sm mt-2 max-w-md mx-auto">
          Cada momento marcado para sempre na nossa trajetória juntos.
        </p>
      </div>

      <div className="relative border-l-2 border-rose-500/30 ml-4 md:ml-32 space-y-10">
        {timeline.map((item, idx) => (
          <div key={idx} className="relative pl-8 md:pl-10 group">
            {/* Timeline node heart icon */}
            <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-slate-950 border-2 border-rose-500 flex items-center justify-center text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.5)] group-hover:scale-115 transition-transform duration-300">
              <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
            </div>

            {/* Desktop Date badge on the left side */}
            <div className="hidden md:block absolute -left-36 top-2 text-right w-28 text-xs font-bold tracking-wider text-rose-300 uppercase">
              {item.date}
            </div>

            {/* Milestone Card */}
            <div className="p-5 md:p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-rose-500/40 backdrop-blur-md shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-rose-400 md:hidden mb-2">
                <Calendar className="w-3.5 h-3.5" />
                <span>{item.date}</span>
              </div>
              
              <h3 className="text-xl font-bold text-slate-100 group-hover:text-rose-300 transition-colors">
                {item.title}
              </h3>
              
              <p className="text-slate-300 text-sm leading-relaxed mt-2">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
