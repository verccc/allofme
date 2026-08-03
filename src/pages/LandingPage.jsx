import React, { useState } from 'react';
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
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Smartphone,
  ChevronDown,
  Star,
  Gift,
  Flame,
  Award
} from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const faqs = [
    {
      q: 'Como funciona o envio da surpresa para a pessoa amada?',
      a: 'Assim que você cria e finaliza a sua página, geramos um link exclusivo (ex: allofmelove.vercel.app/surpresa/casal-xyz) e um QR Code em imagem HD. Você pode enviar o link direto no WhatsApp ou imprimir o QR Code em um cartão ou presente físico!'
    },
    {
      q: 'Como funciona a liberação automática após o pagamento Pix?',
      a: 'O pagamento é processado instantaneamente via Pix. O sistema identifica a confirmação do banco em segundos e libera o link da página para a sua pessoa amada sem precisar enviar comprovante manualmente.'
    },
    {
      q: 'Posso colocar nossa música favorita do YouTube ou Spotify?',
      a: 'Sim! Você pode colocar qualquer link de música do YouTube ou MP3. A música tocará de fundo com um player romântico flutuante e botão de pausar/tocar.'
    },
    {
      q: 'Qual a diferença entre o Plano Digital e o Plano Eterno?',
      a: 'O Plano Digital (R$ 2,99) dá acesso completo à página por 1 ano. O Plano Eterno (R$ 5,99) dá acesso vitalício sem expiração e inclui o Gerador de Cartão QR Code em alta definição para impressão.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative overflow-hidden font-sans">
      <FloatingHearts />
      <Navbar />

      {/* Hero Spotlight Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[700px] glow-spotlight pointer-events-none z-0" />

      {/* Hero Section */}
      <section className="relative pt-12 md:pt-20 pb-20 px-4 md:px-6 max-w-7xl mx-auto text-center z-20 flex flex-col items-center">
        
        {/* Animated Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-rose-500/15 via-pink-500/10 to-amber-500/15 border border-rose-500/30 text-rose-200 text-xs md:text-sm font-extrabold uppercase tracking-widest mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(244,63,94,0.2)] animate-pulse">
          <Sparkles className="w-4 h-4 text-amber-300" /> A Plataforma #1 de Surpresas Para Casais
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight font-serif max-w-5xl leading-[1.15]">
          Transforme Sua História em um Presente Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-300 to-amber-300">Inesquecível</span> ❤️
        </h1>

        <p className="text-slate-300 text-base md:text-xl max-w-3xl mt-6 leading-relaxed font-light">
          Crie em 2 minutos uma página exclusiva com <strong className="text-white font-semibold">contador de tempo de namoro ao vivo</strong>, fotos marcantes, música de fundo, linha do tempo, quiz do casal e QR Code imprimível.
        </p>

        {/* CTA Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 w-full sm:w-auto">
          <button
            onClick={() => navigate('/criar?plano=5.99')}
            className="w-full sm:w-auto px-9 py-4.5 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 hover:brightness-110 text-white font-extrabold text-base md:text-lg shadow-[0_0_40px_rgba(225,29,72,0.6)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 group"
          >
            <Heart className="w-6 h-6 fill-white text-white group-hover:scale-110 transition-transform" />
            <span>Criar Nossa Surpresa ❤️ (R$ 5,99)</span>
          </button>

          <button
            onClick={() => navigate('/surpresa/exemplo-amor')}
            className="w-full sm:w-auto px-8 py-4.5 rounded-full bg-slate-900/90 border border-rose-500/30 hover:border-rose-500/70 text-rose-200 font-bold text-base md:text-lg backdrop-blur-md shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-amber-300" /> Ver Exemplo Ao Vivo
          </button>
        </div>

        {/* Guarantee Pill */}
        <div className="flex items-center gap-6 mt-6 text-xs md:text-sm text-slate-400 font-medium">
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Pagamento Seguro Pix</span>
          <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-amber-400" /> Liberação Instantânea</span>
        </div>

        {/* Live Smartphone Interactive Preview Showcase */}
        <div className="mt-16 w-full max-w-md relative group">
          <div className="absolute -inset-2 rounded-[44px] bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 opacity-40 blur-2xl group-hover:opacity-75 transition duration-700"></div>
          
          <div className="relative rounded-[38px] bg-slate-950 border-4 border-slate-800 p-5 shadow-[0_0_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 mb-4">
              <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5 font-mono">
                <Smartphone className="w-4 h-4 text-rose-400" /> allofmelove.vercel.app/surpresa
              </span>
              <span className="flex items-center gap-1 text-[10px] font-extrabold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> AO VIVO
              </span>
            </div>

            <div className="text-center space-y-3">
              <h3 className="text-3xl font-serif font-bold text-white tracking-tight">Gabriel & Sofia</h3>
              <p className="text-xs text-rose-300 font-mono bg-rose-500/10 py-1 px-3 rounded-full border border-rose-500/20 inline-block">
                Juntos Há: 2 Anos, 4 Meses, 18 Dias
              </p>
              
              <div className="h-44 rounded-2xl overflow-hidden relative shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800"
                  alt="Casal Exemplo"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex items-end p-4">
                  <span className="text-xs text-white font-serif italic drop-shadow-md">"Você é o melhor capítulo da minha vida."</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* How It Works Section */}
      <section id="como-funciona" className="py-20 px-4 md:px-6 bg-gradient-to-b from-slate-950 via-slate-900/80 to-slate-950 border-y border-slate-800/80 z-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-extrabold text-rose-400 uppercase tracking-widest bg-rose-500/10 px-3.5 py-1.5 rounded-full border border-rose-500/20">
              Simples, Rápido & Mágico
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white font-serif mt-4">
              Como Funciona em 3 Passos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl glass-panel glass-panel-hover flex flex-col items-center text-center relative group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white font-extrabold text-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform">
                1
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-serif">Preencha o Formulário</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Insira o nome de vocês, a data de início do relacionamento, fotos marcantes, música favorita e sua mensagem especial.
              </p>
            </div>

            <div className="p-8 rounded-3xl glass-panel glass-panel-hover flex flex-col items-center text-center relative group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 text-white font-extrabold text-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform">
                2
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-serif">Pagamento Pix Instantâneo</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Pague via Pix. O sistema identifica a confirmação em segundos e desbloqueia a página automaticamente!
              </p>
            </div>

            <div className="p-8 rounded-3xl glass-panel glass-panel-hover flex flex-col items-center text-center relative group">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-rose-500 text-white font-extrabold text-2xl flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform">
                3
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-serif">Envie e Emocione!</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Envie o link direto no WhatsApp ou baixe o cartão com QR Code para imprimir e entregar com presente físico!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="recursos" className="py-24 px-4 md:px-6 max-w-7xl mx-auto z-20">
        <div className="text-center mb-16">
          <span className="text-xs font-extrabold text-rose-400 uppercase tracking-widest bg-rose-500/10 px-3.5 py-1.5 rounded-full border border-rose-500/20">
            Experiência Romântica Completa
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-serif mt-4">
            Tudo o Que Seu Amor Merece Receber
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl glass-panel glass-panel-hover">
            <Clock className="w-10 h-10 text-rose-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2 font-serif">Contador Ao Vivo</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Contagem em tempo real de anos, meses, dias, horas, minutos e segundos do amor de vocês.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-panel glass-panel-hover">
            <Music className="w-10 h-10 text-pink-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2 font-serif">Trilha Sonora do Casal</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Integração com áudio de fundo e YouTube para tocar a música marcante do casal.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-panel glass-panel-hover">
            <Camera className="w-10 h-10 text-rose-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2 font-serif">Galeria Lightbox HD</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Espaço para fotos marcantes com suporte a visualização ampliada em tela cheia.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-panel glass-panel-hover">
            <HelpCircle className="w-10 h-10 text-amber-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2 font-serif">Quiz de Sintonia</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Perguntas divertidas com comemoração em confetes ao acertar os detalhes da relação.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-panel glass-panel-hover">
            <QrCode className="w-10 h-10 text-rose-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2 font-serif">Cartão QR Code Imprimível</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Gere um lindo cartão com QR Code para imprimir e colocar em caixas de presentes, flores ou cartas.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-panel glass-panel-hover">
            <Zap className="w-10 h-10 text-emerald-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2 font-serif">Liberação Instantânea</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Pagou via Pix, a confirmação ocorre em segundos e o link é desbloqueado automaticamente!
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section with New Prices */}
      <section id="planos" className="py-24 px-4 md:px-6 bg-slate-900/60 border-t border-slate-800/80 z-20 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-extrabold text-rose-400 uppercase tracking-widest bg-rose-500/10 px-3.5 py-1.5 rounded-full border border-rose-500/20">
              Preço Acessível Para Todos
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white font-serif mt-4">
              Escolha Seu Plano e Crie Agora
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            
            {/* Standard Digital Plan */}
            <div className="p-8 md:p-10 rounded-3xl bg-slate-950 border border-slate-800 flex flex-col justify-between hover:border-rose-500/40 transition-all duration-300">
              <div>
                <h3 className="text-2xl font-bold text-white font-serif">Plano Digital</h3>
                <p className="text-slate-400 text-xs mt-1">Acesso online completo por 1 ano</p>
                
                <div className="my-6">
                  <span className="text-5xl font-extrabold text-white">R$ 2,99</span>
                  <span className="text-slate-400 text-xs ml-2 uppercase tracking-wider font-semibold">pagamento único</span>
                </div>

                <ul className="space-y-4 text-sm text-slate-300 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" /> Página personalizada completa
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" /> Contador ao vivo de namoro
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" /> Galeria de fotos
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" /> Trilha sonora + Quiz do casal
                  </li>
                </ul>
              </div>

              <button
                onClick={() => navigate('/criar?plano=2.99')}
                className="w-full py-4 rounded-full bg-slate-900 border border-rose-500/40 hover:bg-rose-600 hover:text-white text-rose-300 font-extrabold text-sm transition-all shadow-md"
              >
                Criar Plano Digital (R$ 2,99)
              </button>
            </div>

            {/* Eternal Plan (Featured) */}
            <div className="p-8 md:p-10 rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900 to-rose-950/70 border-2 border-rose-500 flex flex-col justify-between relative shadow-[0_0_50px_rgba(244,63,94,0.3)] transform hover:scale-[1.02] transition-all duration-300">
              <div className="absolute -top-4 right-8 px-4 py-1 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white text-xs font-extrabold tracking-wider uppercase shadow-md flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-white" /> Mais Escolhido
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white font-serif flex items-center gap-2">
                  Plano Eterno + QR Code <Sparkles className="w-5 h-5 text-amber-300" />
                </h3>
                <p className="text-rose-200 text-xs mt-1">Acesso vitalício + Cartão QR Code HD para impressão</p>
                
                <div className="my-6">
                  <span className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-pink-200 to-amber-200">
                    R$ 5,99
                  </span>
                  <span className="text-slate-400 text-xs ml-2 uppercase tracking-wider font-semibold">pagamento único</span>
                </div>

                <ul className="space-y-4 text-sm text-rose-100 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" /> <strong className="text-white">Acesso Vitalício sem expiração</strong>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" /> <strong className="text-white">Gerador de Cartão QR Code HD</strong>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" /> Fotos ilimitadas + Linha do tempo
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" /> Proteção por senha opcional
                  </li>
                </ul>
              </div>

              <button
                onClick={() => navigate('/criar?plano=5.99')}
                className="w-full py-4.5 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 hover:brightness-110 text-white font-extrabold text-base shadow-lg transition-all"
              >
                Criar Plano Eterno (R$ 5,99) ❤️
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-24 px-4 md:px-6 max-w-4xl mx-auto z-20">
        <div className="text-center mb-16">
          <span className="text-xs font-extrabold text-rose-400 uppercase tracking-widest bg-rose-500/10 px-3.5 py-1.5 rounded-full border border-rose-500/20">
            Dúvidas Frequentes
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white font-serif mt-4">
            Perguntas Frequentes
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-6 text-left font-bold text-white flex items-center justify-between gap-4 text-base md:text-lg font-serif"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-rose-400 shrink-0 transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>

              {openFaq === idx && (
                <div className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-slate-800/60 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
