"use client";

import React, { useState, useEffect, useRef, ChangeEvent } from 'react';
import { Upload, Download, Share2, Copy, Check, Zap } from 'lucide-react';
import heic2any from 'heic2any';

type Format = 'PFP' | 'CARD';

const BUILDER_TITLES = [
  "FULL-STACK WIZARD",
  "PROMPT WHISPERER",
  "SHIP-IT SPECIALIST",
  "CODE NINJA",
  "BUG HUNTER",
  "DESIGN MAGICIAN",
  "PIXEL PUSHER",
  "10X DREAMER",
];

function getBuilderTitle(name: string): string {
  if (!name.trim()) return "MYSTERIOUS BUILDER";
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % BUILDER_TITLES.length;
  return BUILDER_TITLES[index];
}

export default function FrameGenerator() {
  const [format, setFormat] = useState<Format>('PFP');
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sharing, setSharing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const builderTitle = getBuilderTitle(name);

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    try {
      let imageBlob: Blob = file;
      if (file.type === 'image/heic' || file.name.toLowerCase().endsWith('.heic')) {
        const converted = await heic2any({ blob: file, toType: 'image/jpeg' });
        imageBlob = Array.isArray(converted) ? converted[0] : converted;
      }
      
      const url = URL.createObjectURL(imageBlob);
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        setPhoto(img);
        setIsProcessing(false);
      };
      img.src = url;
    } catch (err) {
      console.error(err);
      alert("Failed to load image. Please try a different one.");
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = async () => {
      // Ensure fonts are loaded before drawing text
      await document.fonts.ready;

      // Helper: Draw halftone pattern
      const drawHalftone = (w: number, h: number, fill: string) => {
        ctx.fillStyle = fill;
        for(let x = 0; x < w; x += 20) {
          for(let y = 0; y < h; y += 20) {
            ctx.beginPath();
            ctx.arc(x, y, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      };

      if (format === 'PFP') {
        canvas.width = 1080;
        canvas.height = 1080;
        
        // Background
        ctx.fillStyle = '#011F26'; // Deep Black/Teal
        ctx.fillRect(0, 0, 1080, 1080);
        
        // Halftone texture
        drawHalftone(1080, 1080, 'rgba(255,255,255,0.05)');

        // Photo Border / Drop shadow effect
        const photoSize = 900;
        const photoX = (1080 - photoSize) / 2;
        const photoY = 50;

        // Offset Gold Shadow
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(photoX + 25, photoY + 25, photoSize, photoSize);

        // Photo slot (Square, sharp edges)
        if (photo) {
          const size = Math.min(photo.width, photo.height);
          const startX = (photo.width - size) / 2;
          const startY = (photo.height - size) / 2;
          
          ctx.drawImage(photo, startX, startY, size, size, photoX, photoY, photoSize, photoSize);
        } else {
          ctx.fillStyle = '#F5F5F5';
          ctx.fillRect(photoX, photoY, photoSize, photoSize);
          // Placeholder grid
          drawHalftone(1080, 1080, 'rgba(0,0,0,0.1)');
        }

        // Inner frame border
        ctx.strokeStyle = '#FF4500'; // Hot orange
        ctx.lineWidth = 12;
        ctx.strokeRect(photoX, photoY, photoSize, photoSize);

        // Angled decorative shard
        ctx.fillStyle = '#FF4500';
        ctx.beginPath();
        ctx.moveTo(photoX - 40, photoY + 150);
        ctx.lineTo(photoX + 80, photoY + 150);
        ctx.lineTo(photoX + 40, photoY + 250);
        ctx.lineTo(photoX - 80, photoY + 250);
        ctx.fill();

        // Massive typography overlapping the frame
        ctx.fillStyle = '#FF4500';
        ctx.font = '400 240px Anton, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        // Add a black outline to text to separate from photo
        ctx.strokeStyle = '#011F26';
        ctx.lineWidth = 25;
        ctx.strokeText('HH GOA', 540, 1020);
        ctx.fillText('HH GOA', 540, 1020);

        ctx.fillStyle = '#F2C94C';
        ctx.font = '400 180px Anton, sans-serif';
        ctx.strokeText('2026', 540, 1150);
        ctx.fillText('2026', 540, 1150);

        // Top corner label
        ctx.fillStyle = '#011F26';
        ctx.fillRect(photoX, photoY, 220, 60);
        ctx.fillStyle = '#F5F5F5';
        ctx.font = '700 28px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.letterSpacing = '4px';
        ctx.fillText('BUILDER', photoX + 110, photoY + 32);

      } else {
        // CARD FORMAT
        canvas.width = 1080;
        canvas.height = 1350;

        // Base Background
        ctx.fillStyle = '#011F26';
        ctx.fillRect(0, 0, 1080, 1350);

        // Diagonal split for background
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.moveTo(0, 1350);
        ctx.lineTo(1080, 900);
        ctx.lineTo(1080, 1350);
        ctx.fill();

        // Halftone pattern
        drawHalftone(1080, 1350, 'rgba(255, 255, 255, 0.04)');

        // Sharp Orange Diagonal Shard
        ctx.fillStyle = '#FF4500';
        ctx.beginPath();
        ctx.moveTo(0, 500);
        ctx.lineTo(1080, 200);
        ctx.lineTo(1080, 300);
        ctx.lineTo(0, 600);
        ctx.fill();

        // Header Text
        ctx.fillStyle = '#FF4500';
        ctx.font = '400 160px Anton, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('HH GOA', 80, 60);
        ctx.fillStyle = '#F2C94C';
        ctx.fillText('2026', 80, 210);

        // Photo slot - Trading card style offset
        const photoSize = 480;
        const photoX = 520;
        const photoY = 100;

        // Gold shadow
        ctx.fillStyle = '#F2C94C';
        ctx.fillRect(photoX + 20, photoY + 20, photoSize, photoSize);

        // Photo
        if (photo) {
          const size = Math.min(photo.width, photo.height);
          const startX = (photo.width - size) / 2;
          const startY = (photo.height - size) / 2;
          
          ctx.drawImage(photo, startX, startY, size, size, photoX, photoY, photoSize, photoSize);
        } else {
          ctx.fillStyle = '#F5F5F5';
          ctx.fillRect(photoX, photoY, photoSize, photoSize);
          ctx.fillStyle = '#011F26';
          ctx.fillRect(photoX + 10, photoY + 10, photoSize - 20, photoSize - 20);
        }

        // Thick border
        ctx.strokeStyle = '#011F26';
        ctx.lineWidth = 15;
        ctx.strokeRect(photoX, photoY, photoSize, photoSize);

        // Builder Title (Angled Stamped Badge)
        ctx.save();
        ctx.translate(540, 750);
        ctx.rotate(-4 * Math.PI / 180);
        
        ctx.fillStyle = '#FF4500';
        ctx.fillRect(-400, -60, 800, 120);
        
        ctx.strokeStyle = '#011F26';
        ctx.lineWidth = 8;
        ctx.strokeRect(-392, -52, 784, 104);

        ctx.fillStyle = '#011F26';
        ctx.font = '400 80px Anton, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(builderTitle, 0, 8);
        ctx.restore();

        // Details Name & Role
        ctx.fillStyle = '#F5F5F5';
        ctx.font = '400 140px Anton, sans-serif';
        ctx.textAlign = 'center';
        
        const displayRole = (role || 'YOUR STACK/ROLE').toUpperCase();
        const displayName = (name || 'YOUR NAME').toUpperCase();

        // Name
        ctx.fillText(displayName, 540, 1050);

        // Role (Space Grotesk, heavily kerned via hack or just letterSpacing if supported)
        ctx.fillStyle = '#F2C94C';
        ctx.font = '700 45px "Space Grotesk", sans-serif';
        ctx.letterSpacing = '8px';
        ctx.fillText(displayRole, 540, 1180);

        // Small decorative 2026 stamp
        ctx.save();
        ctx.translate(950, 1220);
        ctx.rotate(15 * Math.PI / 180);
        ctx.fillStyle = 'rgba(255, 69, 0, 0.8)'; // Red-orange stamp
        ctx.font = '400 90px Anton, sans-serif';
        ctx.fillText('26', 0, 0);
        ctx.restore();
      }
    };

    render();
  }, [format, photo, name, role, builderTitle]);

  const getCanvasBlob = async (): Promise<Blob | null> => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), 'image/png');
    });
  };

  const handleDownload = async () => {
    const blob = await getCanvasBlob();
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'hh-goa-2026-frame.png';
    a.click();
    URL.revokeObjectURL(url);
  };

  const caption = "Just made my HH Goa 2026 badge! #FrameInGoa";

  const handleShareX = async () => {
    const blob = await getCanvasBlob();
    if (!blob) return;

    const file = new File([blob], 'hh-goa-2026-frame.png', { type: 'image/png' });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          text: caption,
        });
        return;
      } catch (err) {
        console.log('Native share cancelled or failed', err);
      }
    }

    // Fallback: Upload to Vercel Blob and use dynamic share page
    setSharing(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (!res.ok) throw new Error('Upload failed');
      const { id } = await res.json();
      
      const shareUrl = `${window.location.origin}/share/${id}`;
      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(caption)}&url=${encodeURIComponent(shareUrl)}`;
      window.open(twitterUrl, '_blank');
    } catch (err) {
      console.error(err);
      alert('Failed to share to X. You can download it and share manually!');
    }
    setSharing(false);
  };

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-md mx-auto w-full flex flex-col gap-8 pb-40">
      {/* Format Toggle (Sharp Blocks) */}
      <div className="flex mx-4 border-4 border-hhgoa-black bg-hhgoa-black">
        <button 
          onClick={() => setFormat('PFP')}
          className={`flex-1 py-4 px-4 text-sm font-space font-bold uppercase tracking-widest transition-colors ${format === 'PFP' ? 'bg-hhgoa-orange text-hhgoa-black' : 'bg-hhgoa-black text-hhgoa-sand hover:bg-hhgoa-black/80'}`}
        >
          PFP Frame
        </button>
        <button 
          onClick={() => setFormat('CARD')}
          className={`flex-1 py-4 px-4 text-sm font-space font-bold uppercase tracking-widest transition-colors ${format === 'CARD' ? 'bg-hhgoa-orange text-hhgoa-black' : 'bg-hhgoa-black text-hhgoa-sand hover:bg-hhgoa-black/80'}`}
        >
          Builder ID
        </button>
      </div>

      {/* Uploader */}
      <div className="mx-4 relative group">
        <label className="flex flex-col items-center justify-center w-full h-36 border-4 border-dashed border-hhgoa-black bg-hhgoa-sand hover:bg-hhgoa-gold transition-colors cursor-pointer group-hover:border-hhgoa-orange">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <Upload className="w-10 h-10 mb-3 text-hhgoa-black group-hover:text-hhgoa-orange transition-colors" />
            <p className="text-sm font-space font-bold uppercase tracking-widest text-hhgoa-black">
              {isProcessing ? "PROCESSING..." : "UPLOAD CLEAR PHOTO"}
            </p>
          </div>
          <input 
            type="file" 
            className="hidden" 
            accept="image/*" 
            capture="user"
            onChange={handleFileUpload} 
          />
        </label>
      </div>

      {/* Form Details (Card Only) */}
      {format === 'CARD' && (
        <div className="mx-4 flex flex-col gap-5 p-6 bg-hhgoa-black border-l-8 border-hhgoa-gold">
          <div>
            <label className="block text-xs font-space font-bold text-hhgoa-sand mb-2 uppercase tracking-[0.15em]">Operative Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="SATOSHI"
              className="w-full bg-hhgoa-sand border-2 border-transparent px-4 py-3 outline-none focus:border-hhgoa-orange font-space font-bold text-hhgoa-black placeholder:text-gray-400 uppercase"
            />
          </div>
          <div>
            <label className="block text-xs font-space font-bold text-hhgoa-sand mb-2 uppercase tracking-[0.15em]">Primary Stack / Role</label>
            <input 
              type="text" 
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="FRONTEND ENGINEER"
              className="w-full bg-hhgoa-sand border-2 border-transparent px-4 py-3 outline-none focus:border-hhgoa-orange font-space font-bold text-hhgoa-black placeholder:text-gray-400 uppercase"
            />
          </div>
        </div>
      )}

      {/* Canvas Preview */}
      <div className="mx-4 relative">
        <div className="absolute inset-0 bg-hhgoa-orange transform translate-x-2 translate-y-2 pointer-events-none" />
        <div className="relative border-4 border-hhgoa-black bg-hhgoa-black">
          <canvas 
            ref={canvasRef} 
            className="w-full h-auto max-w-full block"
            style={{ aspectRatio: format === 'PFP' ? '1/1' : '1080/1350' }}
          />
        </div>
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-hhgoa-black p-4 z-50 border-t-4 border-hhgoa-orange shadow-[0_-10px_40px_rgba(255,69,0,0.1)]">
        <div className="max-w-md mx-auto flex flex-col gap-3">
          <div className="flex gap-3">
            <button 
              onClick={handleDownload}
              className="flex-1 bg-hhgoa-sand text-hhgoa-black py-4 font-space font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white transition-colors border-2 border-transparent"
            >
              <Download className="w-5 h-5" />
              Download
            </button>
            <button 
              onClick={handleShareX}
              disabled={sharing}
              className="flex-1 bg-hhgoa-orange text-hhgoa-black py-4 font-space font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#FF5A1F] transition-colors disabled:opacity-70 border-2 border-transparent"
            >
              {sharing ? <Zap className="w-5 h-5 animate-pulse" /> : <Share2 className="w-5 h-5" />}
              {sharing ? "PROCESSING" : "SHARE TO X"}
            </button>
          </div>
          <button 
            onClick={handleCopyCaption}
            className="text-xs font-space font-bold tracking-widest text-hhgoa-sand hover:text-hhgoa-gold flex items-center justify-center gap-2 py-2 uppercase"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? "COPIED TO CLIPBOARD" : "COPY HASHTAG CAPTION"}
          </button>
        </div>
      </div>
    </div>
  );
}
