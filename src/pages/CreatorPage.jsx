import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CoupleTimer from '../components/CoupleTimer';
import TimelineSection from '../components/TimelineSection';
import GallerySection from '../components/GallerySection';
import QuizSection from '../components/QuizSection';
import { createPage } from '../services/api';
import {
  Heart,
  Music,
  Camera,
  Calendar,
  HelpCircle,
  FileText,
  Eye,
  Smartphone,
  Monitor,
  Plus,
  Trash2,
  Lock,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function CreatorPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const requestedPlanPrice = Number(searchParams.get('plano'));
  const selectedPlanPrice = requestedPlanPrice === 7.90 ? 7.90 : 4.90;

  const [activeTab, setActiveTab] = useState('basic');
  const [previewMode, setPreviewMode] = useState('mobile'); // 'mobile' | 'desktop'
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    names: 'Gabriel & Sofia',
    startDate: '2023-06-12T20:00',
    theme: 'classic-rose',
    musicUrl: 'https://www.youtube.com/watch?v=450p7goxZqg',
    coverPhoto: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=1200',
    photos: [
      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=800'
    ],
    letterTitle: 'Carta Para Meu Grande Amor',
    letterContent: 'Você me mostrou o que é amar de verdade. Agradeço por cada dia, cada abraço e cada risada compartilhada ao seu lado!',
    timeline: [
      { date: '12/06/2023', title: 'Nosso Primeiro Encontro', description: 'Um café inesquecível que mudou tudo.' },
      { date: '15/12/2023', title: 'Primeira Viagem Juntos', description: 'Pôr do sol incrível na praia.' }
    ],
    quiz: [
      { question: 'Qual foi o nosso primeiro passeio?', options: ['Cinema', 'Café no centro', 'Praia', 'Parque'], correctAnswer: 1 }
    ],
    passcode: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Gallery Photo Handlers
  const handleAddPhoto = () => {
    const url = prompt('Insira a URL da foto (ou link de imagem):');
    if (url) {
      setFormData(prev => ({ ...prev, photos: [...prev.photos, url] }));
    }
  };

  const handleRemovePhoto = (index) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index)
    }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photos: [...prev.photos, reader.result] }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Timeline Handlers
  const handleAddTimelineItem = () => {
    setFormData(prev => ({
      ...prev,
      timeline: [
        ...prev.timeline,
        { date: 'Novo Momento', title: 'Título da Memória', description: 'Descreva este momento especial.' }
      ]
    }));
  };

  const handleUpdateTimelineItem = (index, field, value) => {
    const updated = [...formData.timeline];
    updated[index][field] = value;
    setFormData(prev => ({ ...prev, timeline: updated }));
  };

  const handleRemoveTimelineItem = (index) => {
    setFormData(prev => ({
      ...prev,
      timeline: prev.timeline.filter((_, i) => i !== index)
    }));
  };

  // Quiz Handlers
  const handleAddQuizQuestion = () => {
    setFormData(prev => ({
      ...prev,
      quiz: [
        ...prev.quiz,
        { question: 'Nova Pergunta?', options: ['Opção A', 'Opção B', 'Opção C', 'Opção D'], correctAnswer: 0 }
      ]
    }));
  };

  const handleUpdateQuiz = (qIndex, field, value) => {
    const updated = [...formData.quiz];
    updated[qIndex][field] = value;
    setFormData(prev => ({ ...prev, quiz: updated }));
  };

  const handleUpdateQuizOption = (qIndex, optIndex, value) => {
    const updated = [...formData.quiz];
    updated[qIndex].options[optIndex] = value;
    setFormData(prev => ({ ...prev, quiz: updated }));
  };

  const handleRemoveQuiz = (index) => {
    setFormData(prev => ({
      ...prev,
      quiz: prev.quiz.filter((_, i) => i !== index)
    }));
  };

  // Submit and Create
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const payload = {
        ...formData,
        planPrice: selectedPlanPrice
      };
      const result = await createPage(payload);
      if (result.success && result.id) {
        navigate(`/checkout/${result.id}`);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Erro ao salvar surpresa.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Customization Form */}
        <div className="lg:col-span-6 flex flex-col space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-white font-serif flex items-center gap-2">
                Monte Sua Surpresa <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
              </h1>
              <p className="text-slate-400 text-xs mt-1">
                Preencha os dados e acompanhe o resultado ao vivo ao lado.
              </p>
            </div>
            <div className="px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-bold">
              Plano: R$ {selectedPlanPrice.toFixed(2)}
            </div>
          </div>

          {/* Form Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800">
            <button
              onClick={() => setActiveTab('basic')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                activeTab === 'basic' ? 'bg-rose-600 text-white shadow-md' : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              <Heart className="w-3.5 h-3.5" /> Casal & Data
            </button>

            <button
              onClick={() => setActiveTab('media')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                activeTab === 'media' ? 'bg-rose-600 text-white shadow-md' : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              <Camera className="w-3.5 h-3.5" /> Música & Fotos
            </button>

            <button
              onClick={() => setActiveTab('story')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                activeTab === 'story' ? 'bg-rose-600 text-white shadow-md' : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> Carta & História
            </button>

            <button
              onClick={() => setActiveTab('quiz')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                activeTab === 'quiz' ? 'bg-rose-600 text-white shadow-md' : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" /> Quiz
            </button>
          </div>

          {/* TAB 1: Basic & Date */}
          {activeTab === 'basic' && (
            <div className="space-y-4 bg-slate-900/60 p-5 rounded-2xl border border-slate-800">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Nomes do Casal
                </label>
                <input
                  type="text"
                  value={formData.names}
                  onChange={(e) => handleInputChange('names', e.target.value)}
                  placeholder="Ex: Gabriel & Sofia"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:border-rose-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-rose-400" /> Data e Hora de Início do Relacionamento
                </label>
                <input
                  type="datetime-local"
                  value={formData.startDate}
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:border-rose-500 focus:outline-none"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Esta data alimentará o contador de tempo preciso em anos, meses, dias e segundos!
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-rose-400" /> Senha de Acesso (Opcional)
                </label>
                <input
                  type="text"
                  value={formData.passcode}
                  onChange={(e) => handleInputChange('passcode', e.target.value)}
                  placeholder="Ex: 1206 (Deixe em branco para acesso livre)"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:border-rose-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* TAB 2: Music & Photos */}
          {activeTab === 'media' && (
            <div className="space-y-5 bg-slate-900/60 p-5 rounded-2xl border border-slate-800">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center gap-1">
                  <Music className="w-3.5 h-3.5 text-pink-400" /> Link de Música do YouTube ou MP3
                </label>
                <input
                  type="url"
                  value={formData.musicUrl}
                  onChange={(e) => handleInputChange('musicUrl', e.target.value)}
                  placeholder="Ex: https://www.youtube.com/watch?v=..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:border-rose-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Foto de Capa Principal (URL)
                </label>
                <input
                  type="url"
                  value={formData.coverPhoto}
                  onChange={(e) => handleInputChange('coverPhoto', e.target.value)}
                  placeholder="https://..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:border-rose-500 focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-300">
                    Galeria de Fotos ({formData.photos.length})
                  </label>
                  <div className="flex items-center gap-2">
                    <label className="cursor-pointer px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1">
                      <Plus className="w-3.5 h-3.5" /> Enviar do Dispositivo
                      <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                    </label>
                    <button
                      type="button"
                      onClick={handleAddPhoto}
                      className="px-3 py-1 rounded-lg bg-rose-600/30 text-rose-300 hover:bg-rose-600 hover:text-white text-xs font-bold flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Link URL
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mt-3">
                  {formData.photos.map((url, idx) => (
                    <div key={idx} className="relative h-24 rounded-xl overflow-hidden group border border-slate-800">
                      <img src={url} alt={`Foto ${idx}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(idx)}
                        className="absolute top-1 right-1 p-1 rounded-full bg-slate-950/80 text-rose-400 hover:text-rose-200 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Letter & Timeline */}
          {activeTab === 'story' && (
            <div className="space-y-5 bg-slate-900/60 p-5 rounded-2xl border border-slate-800">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Título da Carta de Amor
                </label>
                <input
                  type="text"
                  value={formData.letterTitle}
                  onChange={(e) => handleInputChange('letterTitle', e.target.value)}
                  placeholder="Ex: Carta Aberta Para o Meu Amor"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:border-rose-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Mensagem / Declaração de Amor
                </label>
                <textarea
                  rows={4}
                  value={formData.letterContent}
                  onChange={(e) => handleInputChange('letterContent', e.target.value)}
                  placeholder="Escreva sua declaração com o coração..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:border-rose-500 focus:outline-none resize-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-bold text-slate-300">
                    Linha do Tempo de Momentos
                  </label>
                  <button
                    type="button"
                    onClick={handleAddTimelineItem}
                    className="px-3 py-1 rounded-lg bg-rose-600/30 text-rose-300 text-xs font-bold flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Adicionar Marco
                  </button>
                </div>

                <div className="space-y-3">
                  {formData.timeline.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2 relative">
                      <button
                        type="button"
                        onClick={() => handleRemoveTimelineItem(idx)}
                        className="absolute top-3 right-3 text-rose-400 hover:text-rose-200"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={item.date}
                          onChange={(e) => handleUpdateTimelineItem(idx, 'date', e.target.value)}
                          placeholder="Data (ex: 12/06/2023)"
                          className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-rose-300 font-bold"
                        />
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => handleUpdateTimelineItem(idx, 'title', e.target.value)}
                          placeholder="Título do Momento"
                          className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white font-bold"
                        />
                      </div>
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => handleUpdateTimelineItem(idx, 'description', e.target.value)}
                        placeholder="Descrição curta..."
                        className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Quiz */}
          {activeTab === 'quiz' && (
            <div className="space-y-4 bg-slate-900/60 p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-300">
                  Quiz do Casal ({formData.quiz.length} Perguntas)
                </label>
                <button
                  type="button"
                  onClick={handleAddQuizQuestion}
                  className="px-3 py-1 rounded-lg bg-rose-600/30 text-rose-300 text-xs font-bold flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Adicionar Pergunta
                </button>
              </div>

              {formData.quiz.map((q, qIdx) => (
                <div key={qIdx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 relative">
                  <button
                    type="button"
                    onClick={() => handleRemoveQuiz(qIdx)}
                    className="absolute top-3 right-3 text-rose-400 hover:text-rose-200"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <input
                    type="text"
                    value={q.question}
                    onChange={(e) => handleUpdateQuiz(qIdx, 'question', e.target.value)}
                    placeholder="Pergunta do Quiz..."
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-white"
                  />

                  <div className="grid grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => (
                      <div key={optIdx} className="flex items-center gap-1">
                        <input
                          type="radio"
                          name={`correct-${qIdx}`}
                          checked={q.correctAnswer === optIdx}
                          onChange={() => handleUpdateQuiz(qIdx, 'correctAnswer', optIdx)}
                          title="Marcar como resposta correta"
                        />
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) => handleUpdateQuizOption(qIdx, optIdx, e.target.value)}
                          placeholder={`Opção ${optIdx + 1}`}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs font-bold">
              {errorMessage}
            </div>
          )}

          {/* Main Action Button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 hover:brightness-110 text-white font-extrabold text-base shadow-[0_0_30px_rgba(244,63,94,0.4)] transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Gerando Sua Surpresa...
              </span>
            ) : (
              <>
                <Sparkles className="w-5 h-5" /> Finalizar & Liberar Link (R$ {selectedPlanPrice.toFixed(2)}) <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>

        {/* RIGHT COLUMN: Live Dynamic Preview */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="sticky top-20 space-y-3">
            <div className="flex items-center justify-between px-2">
              <span className="text-xs font-bold text-rose-300 flex items-center gap-1">
                <Eye className="w-4 h-4" /> Pré-visualização Ao Vivo
              </span>
              <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
                <button
                  onClick={() => setPreviewMode('mobile')}
                  className={`p-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                    previewMode === 'mobile' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" /> Celular
                </button>
                <button
                  onClick={() => setPreviewMode('desktop')}
                  className={`p-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                    previewMode === 'desktop' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" /> PC
                </button>
              </div>
            </div>

            {/* Simulated Smartphone Container */}
            <div className={`mx-auto transition-all duration-300 ${previewMode === 'mobile' ? 'max-w-sm' : 'w-full'}`}>
              <div className="rounded-[36px] bg-slate-950 border-4 border-slate-800 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden h-[620px] overflow-y-auto relative">
                
                {/* Cover Hero */}
                <div className="relative h-64 w-full">
                  <img
                    src={formData.coverPhoto || 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800'}
                    alt="Capa"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-end p-6 text-center">
                    <h2 className="text-3xl font-extrabold text-white font-serif tracking-tight drop-shadow-md">
                      {formData.names || 'Gabriel & Sofia'}
                    </h2>
                    <p className="text-xs text-rose-300 font-handwriting text-xl mt-1">
                      Nossa História Eternizada
                    </p>
                  </div>
                </div>

                {/* Live Counter */}
                <div className="py-2">
                  <CoupleTimer startDate={formData.startDate} />
                </div>

                {/* Love Letter */}
                {formData.letterContent && (
                  <div className="p-5 my-4 mx-4 rounded-2xl bg-slate-900/90 border border-rose-500/20 text-center">
                    <h3 className="text-lg font-bold text-rose-300 font-serif mb-2">
                      {formData.letterTitle}
                    </h3>
                    <p className="text-slate-300 text-xs leading-relaxed italic font-serif">
                      "{formData.letterContent}"
                    </p>
                  </div>
                )}

                {/* Gallery */}
                <GallerySection photos={formData.photos} />

                {/* Timeline */}
                <TimelineSection timeline={formData.timeline} />

                {/* Quiz */}
                <QuizSection quiz={formData.quiz} />

                <div className="p-6 text-center text-[10px] text-slate-500">
                  Criado com amor no AllofMe Casais ❤️
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
