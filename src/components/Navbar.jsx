import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Sparkles } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/80 backdrop-blur-md border-b border-rose-500/20">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-600 via-pink-500 to-amber-400 p-0.5 shadow-[0_0_15px_rgba(244,63,94,0.4)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold text-white font-serif tracking-tight flex items-center gap-1">
              AllofMe <span className="text-xs text-rose-400 font-sans tracking-normal font-medium bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/20">Casais</span>
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#como-funciona" className="hover:text-rose-400 transition-colors">Como Funciona</a>
          <a href="#recursos" className="hover:text-rose-400 transition-colors">Recursos</a>
          <a href="#planos" className="hover:text-rose-400 transition-colors">Preços</a>
          <Link to="/surpresa/exemplo-amor" className="text-rose-300 hover:text-rose-200 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Exemplo Ao Vivo
          </Link>
        </nav>

        {/* Action CTA */}
        <button
          onClick={() => navigate('/criar')}
          className="px-4 py-2 md:px-5 md:py-2.5 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-xs md:text-sm shadow-[0_0_20px_rgba(225,29,72,0.4)] transition-all hover:scale-105"
        >
          Criar Nossa Surpresa ❤️
        </button>
      </div>
    </header>
  );
}
