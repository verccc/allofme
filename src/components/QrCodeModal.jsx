import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Download, Share2, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function QrCodeModal({ isOpen, onClose, names, url }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const fullUrl = url.startsWith('http') ? url : `${window.location.origin}${url}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const svgElement = document.getElementById('qr-code-svg');
    if (!svgElement) return;

    const svgData = new XMLSerializer().serializeToString(svgElement);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = 400;
      canvas.height = 400;
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 400, 400);
        ctx.drawImage(img, 20, 20, 360, 360);
        const pngUrl = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.href = pngUrl;
        downloadLink.download = `AllofMe-QRCode-${names.replace(/[^a-z0-9]/gi, '_')}.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      }
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-md bg-slate-900 border border-rose-500/30 rounded-3xl p-6 shadow-2xl text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="text-2xl">🎁</span>
        <h3 className="text-xl font-bold text-white mt-1 font-serif">
          QR Code do Seu Presente
        </h3>
        <p className="text-xs text-slate-400 mt-1 mb-6">
          Imprima ou envie este QR Code em um cartão, caixinha de presente ou carta!
        </p>

        {/* Printable Card Container */}
        <div className="bg-white p-6 rounded-2xl shadow-inner border border-rose-100 flex flex-col items-center mx-auto mb-6">
          <QRCodeSVG
            id="qr-code-svg"
            value={fullUrl}
            size={180}
            fgColor="#be123c"
            bgColor="#ffffff"
            level="H"
            includeMargin={true}
          />
          <p className="text-rose-600 font-bold text-sm font-handwriting mt-3 text-lg">
            {names}
          </p>
          <p className="text-[10px] text-slate-400 tracking-wider uppercase font-semibold">
            Escaneie com a câmera do seu celular
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-rose-400" />}
            {copied ? 'Link Copiado!' : 'Copiar Link'}
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:brightness-110 text-white text-xs font-bold transition-all shadow-md"
          >
            <Download className="w-4 h-4" />
            Baixar QR Code
          </button>
        </div>
      </div>
    </div>
  );
}
