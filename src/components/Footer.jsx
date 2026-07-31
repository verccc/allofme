import React from 'react';
import { Heart, Lock, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-900 py-12 px-4 text-slate-400 text-xs">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
          <span className="font-bold text-slate-200">AllofMe Casais</span>
          <span>— Transformando amor em experiências digitais inesquecíveis.</span>
        </div>

        <div className="flex items-center gap-6 text-slate-400">
          <span className="flex items-center gap-1">
            <Lock className="w-3.5 h-3.5 text-emerald-400" /> Pagamento Seguro via Pix
          </span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-rose-400" /> Liberação Automática do Link
          </span>
        </div>

        <div className="text-slate-500">
          &copy; {new Date().getFullYear()} DearYou Casais. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
