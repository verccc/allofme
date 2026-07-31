import React, { useState } from 'react';
import { Camera, X, Sparkles } from 'lucide-react';

export default function GallerySection({ photos }) {
  const [selectedImage, setSelectedImage] = useState(null);

  if (!photos || photos.length === 0) return null;

  return (
    <div className="w-full max-w-5xl mx-auto my-16 px-4">
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-rose-500/10 border border-rose-500/20 text-rose-300">
          <Camera className="w-3.5 h-3.5 text-rose-400" /> Nossas Memórias
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3 font-serif">
          Galeria de Fotos
        </h2>
        <p className="text-slate-400 text-sm mt-2 max-w-md mx-auto">
          Clique nas fotos para ampliar e relembrar nossos sorrisos.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {photos.map((url, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedImage(url)}
            className="group relative h-64 md:h-72 rounded-2xl overflow-hidden cursor-pointer border border-slate-800 hover:border-rose-500/50 shadow-lg transition-all duration-500 hover:scale-[1.02]"
          >
            <img
              src={url}
              alt={`Memória ${idx + 1}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <span className="text-xs font-semibold text-rose-200 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Ampliar foto
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh] flex items-center justify-center">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 p-2 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={selectedImage}
              alt="Ampliada"
              className="max-w-full max-h-[80vh] rounded-2xl shadow-2xl border border-rose-500/30 object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
