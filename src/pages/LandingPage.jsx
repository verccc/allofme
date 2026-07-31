import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingHearts from '../components/FloatingHearts';
import {
  Heart,
  Clock,
  Music,
  Camera,
  HelpCircle,
  QrCode,
  Sparkles,
  Zap,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  Smartphone
} from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative overflow-hidden">
      <FloatingHearts />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 px-4 max-w-6xl mx-auto text-center z-20 flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-bold uppercase tracking-wider mb-6 animate-pulse">
          <Sparkles className="w-4 h-4 text-rose-400" /> A plataforma #1 de surpresas para casais
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight font-serif max-w-4xl leading-tight">
          Crie um Presente Digital Inesquecível Para o Seu <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300">Amor</span> ❤️
        </h1>

        <p className="text-slate-300 text-base md:text-lg max-w-2xl mt-6 leading-relaxed">
          Monte uma página exclusiva com <strong className="text-white">contador de tempo de namoro ao vivo</strong>, fotos marcantes, música de fundo, linha do tempo da relação, quiz do casal e QR Code para imprimir.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 w-full sm:w-auto">
          <button
            onClick={() => navigate('/criar')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 hover:brightness-110 text-white font-extrabold text-base shadow-[0_0_35px_rgba(225,29,72,0.5)] transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            <Heart className="w-5 h-5 fill-white" /> Criar Nossa Página Agora
          </button>

          <button
            onClick={() => navigate('/surpresa/exemplo-amor')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-900 border border-rose-500/30 hover:border-rose-500/60 text-rose-200 font-bold text-base transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            Ver Exemplo Ao Vivo <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Mobile Mockup Preview */}
        <div className="mt-14 w-full max-w-lg relative group">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 opacity-30 blur-xl group-hover:opacity-50 transition duration-500"></div>
          <div className="relative rounded-3xl bg-slate-900 border border-rose-500/30 p-6 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <span className="text-xs font-bold text-rose-400 flex items-center gap-1">
                <Smartphone className="w-3.5 h-3.5" /> allofme.com.br/surpresa/casal
              </span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            </div>

            <div className="text-center space-y-3">
              <h3 className="text-2xl font-serif font-bold text-white">Gabriel & Sofia</h3>
              <p className="text-xs text-rose-300 font-mono">Juntos Há: 2 Anos, 4 Meses, 18 Dias, 14 Horas</p>
              <div className="h-40 rounded-2xl overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800"
                  alt="Casal Exemplo"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-3">
                  <span className="text-xs text-white font-serif italic">"O melhor capítulo da minha vida."</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section id="como-funciona" className="py-16 px-4 bg-slate-900/60 border-y border-slate-800/80 z-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">Simples & Rápido</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white font-serif mt-2">
              Como Funciona em 3 Passos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center text-center relative">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 font-extrabold text-xl flex items-center justify-center mb-4 border border-rose-500/30">
                1
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Preencha o Formulário</h3>
              <p className="text-slate-400 text-sm">
                Insira o nome do casal, a data de início, fotos, música favorita, quiz e sua declaração.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center text-center relative">
              <div className="w-12 h-12 rounded-2xl bg-pink-500/20 text-pink-400 font-extrabold text-xl flex items-center justify-center mb-4 border border-pink-500/30">
                2
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Pagamento Rápido via Pix</h3>
              <p className="text-slate-400 text-sm">
                Pague via Pix e o sistema confirma em segundos. O link exclusivo da surpresa é liberado imediatamente!
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center text-center relative">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 font-extrabold text-xl flex items-center justify-center mb-4 border border-amber-500/30">
                3
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Envie e Surpreenda!</h3>
              <p className="text-slate-400 text-sm">
                Compartilhe o link pelo WhatsApp ou imprima o QR Code para colocar num presente físico!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="recursos" className="py-20 px-4 max-w-6xl mx-auto z-20">
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">Recursos Inclusos</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white font-serif mt-2">
            Tudo o Que Seu Amor Merece Receber
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-rose-500/30 transition-all">
            <Clock className="w-8 h-8 text-rose-400 mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">Contador Ao Vivo</h3>
            <p className="text-slate-400 text-sm">
              Contagem contínua de anos, meses, dias, horas, minutos e segundos de amor.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-rose-500/30 transition-all">
            <Music className="w-8 h-8 text-pink-400 mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">Música do Casal</h3>
            <p className="text-slate-400 text-sm">
              Integração com áudio de fundo e YouTube para tocar a música especial de vocês.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-rose-500/30 transition-all">
            <Camera className="w-8 h-8 text-rose-400 mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">Galeria Magnífica</h3>
            <p className="text-slate-400 text-sm">
              Espaço para fotos marcantes com suporte a ampliação em tela cheia (lightbox).
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-rose-500/30 transition-all">
            <HelpCircle className="w-8 h-8 text-amber-400 mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">Quiz Interativo</h3>
            <p className="text-slate-400 text-sm">
              Perguntas divertidas para testar o quanto seu parceiro(a) lembra dos detalhes.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-rose-500/30 transition-all">
            <QrCode className="w-8 h-8 text-rose-400 mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">QR Code Imprimível</h3>
            <p className="text-slate-400 text-sm">
              Gere um cartão com QR Code para imprimir e anexar em flores ou presentes.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-rose-500/30 transition-all">
            <Zap className="w-8 h-8 text-emerald-400 mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">Liberação Instantânea</h3>
            <p className="text-slate-400 text-sm">
              Pagou via Pix, o link é desbloqueado no mesmo segundo sem complicação!
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="planos" className="py-20 px-4 bg-slate-900/40 border-t border-slate-800 z-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-rose-400 uppercase tracking-widest">Sem Mensalidades</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white font-serif mt-2">
              Escolha Seu Plano e Crie Agora
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Standard Digital Plan */}
            <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">Plano Digital</h3>
                <p className="text-slate-400 text-xs mt-1">Acesso online completo por 1 ano</p>
                <div className="my-6">
                  <span className="text-4xl font-extrabold text-white">R$ 19,90</span>
                  <span className="text-slate-400 text-xs ml-2">pagamento único</span>
                </div>

                <ul className="space-y-3 text-sm text-slate-300 mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" /> Página personalizada completa
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" /> Contador ao vivo de namoro
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" /> Galeria de até 6 fotos
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" /> Trilha sonora + Quiz do casal
                  </li>
                </ul>
              </div>

              <button
                onClick={() => navigate('/criar?plano=19.90')}
                className="w-full py-3.5 rounded-full bg-slate-900 border border-rose-500/40 hover:bg-rose-600 hover:text-white text-rose-300 font-bold text-sm transition-all"
              >
                Criar Plano Digital
              </button>
            </div>

            {/* Eternal Plan (Featured) */}
            <div className="p-8 rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900 to-rose-950/60 border-2 border-rose-500 flex flex-col justify-between relative shadow-[0_0_40px_rgba(244,63,94,0.25)]">
              <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-[10px] font-extrabold tracking-wider uppercase shadow-md">
                Mais Popular 🔥
              </div>

              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  Plano Eterno + QR Code <Sparkles className="w-4 h-4 text-amber-300" />
                </h3>
                <p className="text-rose-200 text-xs mt-1">Acesso vitalício + Cartão QR Code para impressão</p>
                <div className="my-6">
                  <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-pink-200 to-amber-200">
                    R$ 29,90
                  </span>
                  <span className="text-slate-400 text-xs ml-2">pagamento único</span>
                </div>

                <ul className="space-y-3 text-sm text-rose-100 mb-8">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" /> <strong className="text-white">Acesso Vitalício sem expiração</strong>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" /> <strong className="text-white">Gerador de QR Code Imprimível HD</strong>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" /> Fotos ilimitadas + Linha do tempo
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" /> Proteção por senha opcional
                  </li>
                </ul>
              </div>

              <button
                onClick={() => navigate('/criar?plano=29.90')}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 hover:brightness-110 text-white font-extrabold text-sm shadow-lg transition-all"
              >
                Criar Plano Eterno ❤️
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
