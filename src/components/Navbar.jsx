import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Sparkles, Flame } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/80 backdrop-blur-xl border-b border-rose-500/15 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 md:w-11 md:h-11 rounded-2xl bg-gradient-to-tr from-rose-600 via-pink-500 to-amber-400 p-0.5 shadow-[0_0_20px_rgba(244,63,94,0.5)] group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" />
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-extrabold text-white font-serif tracking-tight flex items-center gap-1.5">
              AllofMe <span className="text-[10px] md:text-xs font-sans tracking-wider font-extrabold bg-gradient-to-r from-rose-500/20 to-pink-500/20 text-rose-300 px-2.5 py-0.5 rounded-full border border-rose-500/30 uppercase">Casais</span>
            </span>
            <span className="text-[10px] text-slate-400 font-sans tracking-widest uppercase hidden sm:inline">Surpresas Românticas</span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300">
          <a href="#como-funciona" className="hover:text-rose-400 transition-colors">Como Funciona</a>
          <a href="#recursos" className="hover:text-rose-400 transition-colors">Recursos</a>
          <a href="#planos" className="hover:text-rose-400 transition-colors">Preços</a>
          <Link to="/surpresa/exemplo-amor" className="text-rose-300 hover:text-rose-200 flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 transition-all hover:bg-rose-500/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Exemplo Ao Vivo
          </Link>
        </nav>

        {/* Action CTA */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/criar')}
            className="relative group overflow-hidden px-5 py-2.5 md:px-6 md:py-3 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 hover:brightness-110 text-white font-extrabold text-xs md:text-sm shadow-[0_0_25px_rgba(225,29,72,0.5)] transition-all hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-300 fill-amber-300" /> Criar Nossa Surpresa
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>

      </div>
    </header>
  );
}
