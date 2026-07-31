import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FloatingHearts from '../components/FloatingHearts';
import CoupleTimer from '../components/CoupleTimer';
import AudioPlayer from '../components/AudioPlayer';
import GallerySection from '../components/GallerySection';
import TimelineSection from '../components/TimelineSection';
import QuizSection from '../components/QuizSection';
import QrCodeModal from '../components/QrCodeModal';
import { getPage } from '../services/api';
import {
  Heart,
  Lock,
  QrCode,
  Share2,
  Sparkles,
  AlertCircle,
  KeyRound,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function SurprisePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showQrModal, setShowQrModal] = useState(false);

  // Passcode lock handling
  const [passcodeEntered, setPasscodeEntered] = useState('');
  const [isUnlockedByPasscode, setIsUnlockedByPasscode] = useState(false);

  useEffect(() => {
    async function loadPage() {
      try {
        setLoading(true);
        const data = await getPage(id);
        setPage(data);
        if (!data.passcode) {
          setIsUnlockedByPasscode(true);
        }
      } catch (err) {
        setError(err.message || 'Página de surpresa não encontrada.');
      } finally {
        setLoading(false);
      }
    }
    loadPage();
  }, [id]);

  useEffect(() => {
    if (page && page.status === 'paid' && isUnlockedByPasscode) {
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.5 }
      });
    }
  }, [page, isUnlockedByPasscode]);

  const handlePasscodeSubmit = (e) => {
    e.preventDefault();
    if (passcodeEntered === page?.passcode) {
      setIsUnlockedByPasscode(true);
    } else {
      alert('Senha incorreta! Tente novamente.');
    }
  };

  const handleShareWhatsApp = () => {
    const fullUrl = window.location.href;
    const text = encodeURIComponent(`Olha a surpresa inesquecível que eu fiz para nós dois! ❤️ ${fullUrl}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-sm text-rose-300 mt-4 font-serif">Preparando a Surpresa Romântica...</p>
      </div>
    );
  }

  if (error || !page) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-center">
            <AlertCircle className="w-12 h-12 text-rose-400 mx-auto mb-2" />
            <h2 className="text-xl font-bold text-white">Surpresa Não Encontrada</h2>
            <p className="text-sm text-rose-200 mt-2">{error || 'Link inválido ou removido.'}</p>
            <button
              onClick={() => navigate('/')}
              className="mt-6 px-6 py-2.5 rounded-full bg-rose-600 text-white font-bold text-xs"
            >
              Criar Nova Surpresa
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // PAYWALL LOCK: If not paid yet!
  if (page.status !== 'paid') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative overflow-hidden">
        <FloatingHearts />
        <Navbar />
        
        <main className="flex-1 flex items-center justify-center p-4 z-20">
          <div className="max-w-md w-full p-8 rounded-3xl bg-slate-900 border-2 border-rose-500/40 text-center shadow-[0_0_50px_rgba(244,63,94,0.3)] backdrop-blur-md">
            <div className="w-16 h-16 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto mb-4 border border-rose-500/40 animate-pulse">
              <Lock className="w-8 h-8" />
            </div>
            
            <h1 className="text-2xl font-extrabold text-white font-serif">
              Surpresa Bloqueada
            </h1>
            
            <p className="text-slate-300 text-sm mt-2 leading-relaxed">
              Esta página de presente para <strong className="text-white">{page.names}</strong> foi gerada com sucesso, mas o link ainda está aguardando o pagamento do Pix para ser liberado!
            </p>

            <div className="my-6 p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <span className="text-xs text-slate-400">Valor do Plano:</span>
              <div className="text-2xl font-extrabold text-rose-400">
                R$ {(page.price || 19.90).toFixed(2)}
              </div>
            </div>

            <button
              onClick={() => navigate(`/checkout/${id}`)}
              className="w-full py-4 rounded-full bg-gradient-to-r from-rose-600 to-pink-600 hover:brightness-110 text-white font-extrabold text-sm shadow-lg transition-all flex items-center justify-center gap-2"
            >
              Ir para o Checkout & Pagar Pix <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  // PASSCODE LOCK SCREEN (If creator set a PIN)
  if (page.passcode && !isUnlockedByPasscode) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <FloatingHearts />
        <div className="max-w-sm w-full p-8 rounded-3xl bg-slate-900 border border-rose-500/30 text-center shadow-2xl z-20">
          <KeyRound className="w-12 h-12 text-rose-400 mx-auto mb-3" />
          <h2 className="text-xl font-bold text-white font-serif">Página Protegida por Senha</h2>
          <p className="text-xs text-slate-400 mt-1 mb-6">
            Insira o código secreto definido para visualizar esta surpresa.
          </p>

          <form onSubmit={handlePasscodeSubmit} className="space-y-4">
            <input
              type="password"
              value={passcodeEntered}
              onChange={(e) => setPasscodeEntered(e.target.value)}
              placeholder="Digite a senha..."
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-center font-bold text-white text-base focus:border-rose-500 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-md transition-all"
            >
              Desbloquear Surpresa ❤️
            </button>
          </form>
        </div>
      </div>
    );
  }

  // UNLOCKED FULL ROMANTIC EXPERIENCE
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative overflow-hidden">
      <FloatingHearts />
      <AudioPlayer musicUrl={page.musicUrl} />

      {/* Hero Banner Section */}
      <section className="relative h-[85vh] min-h-[500px] w-full flex items-center justify-center text-center p-4">
        {/* Cover Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={page.coverPhoto || 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=1200'}
            alt="Capa do Casal"
            className="w-full h-full object-cover filter brightness-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-20 max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs font-bold uppercase tracking-wider mb-6 animate-pulse">
            <Heart className="w-4 h-4 fill-rose-400 text-rose-400" /> Nossa História de Amor
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white font-serif tracking-tight drop-shadow-lg">
            {page.names}
          </h1>

          <p className="text-rose-200 font-handwriting text-2xl md:text-3xl mt-3 drop-shadow">
            "Um amor construído a cada segundo"
          </p>

          {/* Action buttons inside header */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <button
              onClick={() => setShowQrModal(true)}
              className="px-5 py-2.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-rose-500/40 text-rose-200 text-xs font-bold flex items-center gap-2 backdrop-blur-md shadow-lg transition-all"
            >
              <QrCode className="w-4 h-4 text-rose-400" /> Cartão QR Code Imprimível
            </button>

            <button
              onClick={handleShareWhatsApp}
              className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg transition-all"
            >
              <Share2 className="w-4 h-4" /> Compartilhar no WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* Live Precision Relationship Counter */}
      <section className="relative z-20 -mt-16">
        <CoupleTimer startDate={page.startDate} />
      </section>

      {/* Love Letter Section */}
      {page.letterContent && (
        <section className="py-16 px-4 max-w-3xl mx-auto z-20">
          <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-b from-slate-900/90 to-slate-900/50 border border-rose-500/30 backdrop-blur-xl shadow-[0_0_40px_rgba(244,63,94,0.15)] text-center relative">
            <Sparkles className="w-8 h-8 text-rose-400 mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-extrabold text-rose-300 font-serif mb-6">
              {page.letterTitle || 'Para Meu Grande Amor'}
            </h2>
            <div className="text-slate-200 text-base md:text-lg leading-relaxed italic font-serif space-y-4 whitespace-pre-line">
              "{page.letterContent}"
            </div>
            <div className="mt-8 text-rose-400 font-handwriting text-2xl font-bold">
              Com todo o meu amor, para sempre ❤️
            </div>
          </div>
        </section>
      )}

      {/* Photo Gallery */}
      <GallerySection photos={page.photos} />

      {/* Timeline */}
      <TimelineSection timeline={page.timeline} />

      {/* Couple Quiz */}
      <QuizSection quiz={page.quiz} />

      {/* Printable QR Code Modal */}
      <QrCodeModal
        isOpen={showQrModal}
        onClose={() => setShowQrModal(false)}
        names={page.names}
        url={`/surpresa/${id}`}
      />

      <Footer />
    </div>
  );
}
