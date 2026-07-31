import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getPage, createPixCharge, simulatePayment, getPageStatus } from '../services/api';
import { Copy, Check, Lock, ShieldCheck, Sparkles, AlertCircle, ArrowRight, Code } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CheckoutPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Developer mode enabled if URL contains ?dev=true or ?test=1
  const isDevModeParam = searchParams.get('dev') === 'true' || searchParams.get('test') === '1';
  const [showDevPanel, setShowDevPanel] = useState(isDevModeParam);
  const [secretClickCount, setSecretClickCount] = useState(0);

  const [page, setPage] = useState(null);
  const [pixInfo, setPixInfo] = useState(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);
  const [simulating, setSimulating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadCheckoutData() {
      try {
        setLoading(true);
        const pageData = await getPage(id);
        setPage(pageData);

        if (pageData.status === 'paid') {
          navigate(`/surpresa/${id}`);
          return;
        }

        const pixData = await createPixCharge(id);
        setPixInfo(pixData);
      } catch (err) {
        setError(err.message || 'Erro ao carregar checkout.');
      } finally {
        setLoading(false);
      }
    }
    loadCheckoutData();
  }, [id, navigate]);

  // Polling payment status every 3 seconds
  useEffect(() => {
    if (!id || page?.status === 'paid') return;

    const interval = setInterval(async () => {
      try {
        const res = await getPageStatus(id);
        if (res.status === 'paid') {
          confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
          navigate(`/surpresa/${id}`);
        }
      } catch (e) {
        // ignore polling error
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [id, page?.status, navigate]);

  const handleCopyCode = () => {
    if (!pixInfo?.copyPasteCode) return;
    navigator.clipboard.writeText(pixInfo.copyPasteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSecretHeaderClick = () => {
    const nextCount = secretClickCount + 1;
    setSecretClickCount(nextCount);
    if (nextCount >= 5) {
      setShowDevPanel(true);
      alert('Mode Desenvolvedor Ativado! O painel de simulação agora está visível.');
    }
  };

  const handleSimulatePayment = async () => {
    try {
      setSimulating(true);
      const res = await simulatePayment(id);
      if (res.success) {
        confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
        navigate(`/surpresa/${id}`);
      }
    } catch (err) {
      alert('Erro ao simular pagamento: ' + err.message);
    } finally {
      setSimulating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-sm text-slate-400 mt-4 font-bold">Gerando Pagamento Pix Seguros...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-center">
            <AlertCircle className="w-12 h-12 text-rose-400 mx-auto mb-2" />
            <h2 className="text-xl font-bold text-white">Oops!</h2>
            <p className="text-sm text-rose-200 mt-2">{error}</p>
            <button
              onClick={() => navigate('/')}
              className="mt-6 px-6 py-2.5 rounded-full bg-rose-600 text-white font-bold text-xs"
            >
              Voltar para o Início
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-2xl w-full mx-auto p-4 md:p-8 flex flex-col items-center justify-center">
        <div className="w-full bg-slate-900 border border-rose-500/30 rounded-3xl p-6 md:p-8 shadow-[0_0_50px_rgba(244,63,94,0.15)] backdrop-blur-md">
          
          <div className="text-center mb-6">
            <div
              onClick={handleSecretHeaderClick}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-bold uppercase tracking-wider mb-2 cursor-pointer select-none"
              title="Clique para obter detalhes"
            >
              <Lock className="w-3.5 h-3.5" /> Quase Pronto! Liberação Automática
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white font-serif">
              Pagamento Pix — {page?.names}
            </h1>
            <p className="text-slate-400 text-xs mt-1">
              Assim que o Pix for confirmado pelo banco, o link da sua surpresa é liberado instantaneamente!
            </p>
          </div>

          {/* Amount Card */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between mb-6">
            <div>
              <span className="text-xs text-slate-400">Total a pagar:</span>
              <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-300">
                R$ {(page?.price || 19.90).toFixed(2)}
              </div>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30">
                <ShieldCheck className="w-3.5 h-3.5" /> Mercado Pago / Pix
              </span>
            </div>
          </div>

          {/* QR Code Container */}
          {pixInfo?.qrCodeImage && (
            <div className="flex flex-col items-center bg-white p-6 rounded-2xl shadow-inner border border-rose-100 mb-6">
              <img
                src={pixInfo.qrCodeImage}
                alt="QR Code Pix"
                className="w-48 h-48 object-contain"
              />
              <p className="text-slate-800 text-xs font-bold mt-2">
                Abra o aplicativo do seu banco e leia o QR Code Pix acima
              </p>
            </div>
          )}

          {/* Copy Paste Code */}
          <div className="space-y-2 mb-6">
            <label className="block text-xs font-bold text-slate-300">
              Ou use o Pix Copia e Cola:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={pixInfo?.copyPasteCode || ''}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-xs font-mono truncate"
              />
              <button
                onClick={handleCopyCode}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:brightness-110 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shrink-0"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copiado!' : 'Copiar'}
              </button>
            </div>
          </div>

          {/* Auto Checking Status Indicator */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center gap-2 text-xs text-rose-300 font-medium mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></span>
            Aguardando pagamento... (Atualização em tempo real)
          </div>

          {/* DEVELOPER SIMULATION PANEL - VISIBLE ONLY IF SHOWDEVPANEL IS TRUE */}
          {showDevPanel && (
            <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/40 text-center space-y-2 animate-fade-in">
              <div className="text-xs font-bold text-amber-300 flex items-center justify-center gap-1">
                <Code className="w-4 h-4" /> Modulo Restrito de Desenvolvedor
              </div>
              <p className="text-[11px] text-slate-300">
                Este painel de simulação está oculto para clientes normais.
              </p>
              <button
                onClick={handleSimulatePayment}
                disabled={simulating}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg transition-all flex items-center justify-center gap-2"
              >
                {simulating ? (
                  'Aprovando...'
                ) : (
                  <>
                    Simular Pagamento Aprovado (Dev Test) <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}
