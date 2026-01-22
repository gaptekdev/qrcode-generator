import React, { useRef } from 'react';
import QRCode from 'react-qr-code';

interface PreviewCardProps {
  title: string;
  subtitle?: string;
  type: 'QR' | 'BARCODE';
  isGenerated: boolean;
  value: string;
}

export const PreviewCard: React.FC<PreviewCardProps> = ({ title, subtitle, type, isGenerated, value }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    if (!containerRef.current || !isGenerated) return;

    const svg = containerRef.current.querySelector('svg');
    if (!svg) return;

    // Get original SVG dimensions from attributes or viewBox
    const width = parseInt(svg.getAttribute('width') || '256');
    const height = parseInt(svg.getAttribute('height') || '256');
    
    // Scale for high resolution download (e.g., 2048x2048)
    const scale = 8; 
    const downloadWidth = width * scale;
    const downloadHeight = height * scale;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    canvas.width = downloadWidth;
    canvas.height = downloadHeight;
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      if (ctx) {
        // Draw background
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, downloadWidth, downloadHeight);
        
        // Draw image stretched to full canvas size
        ctx.drawImage(img, 0, 0, downloadWidth, downloadHeight);
        
        const pngFile = canvas.toDataURL('image/png', 1.0);
        const downloadLink = document.createElement('a');
        downloadLink.download = `${title.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}.png`;
        downloadLink.href = pngFile;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      }
    };

    // Use Blob instead of btoa for more robust SVG handling (avoids UTF-8 encoding issues)
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    img.src = url;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800">{title}</h3>
          {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
        </div>
        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
          type === 'QR' ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'
        }`}>
          {type}
        </span>
      </div>

      <div 
        ref={containerRef}
        className="aspect-square w-full max-w-[240px] mx-auto mb-6 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center relative group overflow-hidden"
      >
        {!isGenerated ? (
          <div className="text-center p-4">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <p className="text-xs text-slate-400 font-medium">Click Generate to Preview</p>
          </div>
        ) : (
          <div className="w-full h-full p-4 flex items-center justify-center bg-white">
             {type === 'QR' ? (
                <QRCode 
                  value={value} 
                  size={256}
                  style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                  viewBox={`0 0 256 256`}
                  level="H" // High error correction for more dense/robust codes
                />
             ) : (
                <div className="w-full h-1/2 flex gap-[2px] items-end px-2">
                   {/* Placeholder for Barcode as requested focuses on QR */}
                   {Array.from({length: 40}).map((_, i) => (
                      <div key={i} className="bg-slate-800 w-full" style={{height: `${Math.random() * 60 + 40}%`}}></div>
                   ))}
                </div>
             )}
          </div>
        )}
      </div>

      <button 
        onClick={handleDownload}
        disabled={!isGenerated}
        className={`w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-semibold transition-all duration-200 ${
          isGenerated 
            ? 'bg-slate-900 text-white hover:bg-slate-800 active:scale-[0.98]' 
            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
        }`}
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Download Full QR Image
      </button>
    </div>
  );
};
