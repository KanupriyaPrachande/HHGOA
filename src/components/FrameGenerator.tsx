"use client";

import React, { useState, useEffect, useRef, ChangeEvent } from 'react';
import { Camera, Download, Share2, Copy, Check, Zap } from 'lucide-react';
import heic2any from 'heic2any';
import QRCode from 'qrcode';

type Format = 'PFP' | 'CARD';

const BUILDER_TITLES = [
  "COASTLINE COMPILER",
  "FULL-STACK WIZARD",
  "SHIP-IT SPECIALIST",
  "CODE NINJA",
  "DESIGN MAGICIAN",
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
  const [format, setFormat] = useState<Format>('CARD');
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [bgImage, setBgImage] = useState<HTMLImageElement | null>(null);
  const [qrCodeImg, setQrCodeImg] = useState<HTMLImageElement | null>(null);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const builderTitle = getBuilderTitle(name);

  useEffect(() => {
    const img = new Image();
    img.src = '/bg-illustration.jpg';
    img.onload = () => setBgImage(img);
  }, []);

  useEffect(() => {
    const generateQR = async () => {
      try {
        const id = name.trim() ? encodeURIComponent(name.toLowerCase().replace(/\s+/g, '-')) : 'guest';
        const url = `https://hackerhouse.goa/builders/${id}`;
        
        const qrDataUrl = await QRCode.toDataURL(url, {
          width: 200,
          margin: 1,
          color: {
            dark: '#013220',
            light: '#F4F1EA'
          }
        });
        
        const img = new Image();
        img.src = qrDataUrl;
        img.onload = () => setQrCodeImg(img);
      } catch (err) {
        console.error("QR Code error:", err);
      }
    };
    generateQR();
  }, [name]);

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
      await document.fonts.ready;

      const drawNoise = (w: number, h: number, opacity: number) => {
        const id = ctx.createImageData(w, h);
        const data = id.data;
        for (let i = 0; i < data.length; i += 4) {
          const val = Math.random() * 255;
          data[i] = val;
          data[i + 1] = val;
          data[i + 2] = val;
          data[i + 3] = opacity * 255;
        }
        const off = document.createElement('canvas');
        off.width = w; off.height = h;
        off.getContext('2d')?.putImageData(id, 0, 0);
        ctx.save();
        ctx.globalCompositeOperation = 'overlay';
        ctx.drawImage(off, 0, 0);
        ctx.restore();
      };

      if (format === 'PFP') {
        canvas.width = 1080;
        canvas.height = 1080;
        
        ctx.fillStyle = '#013220'; 
        ctx.fillRect(0, 0, 1080, 1080);
        
        if (bgImage) {
          const scale = Math.max(1080 / bgImage.width, 1080 / bgImage.height);
          const x = (1080 - bgImage.width * scale) / 2;
          const y = (1080 - bgImage.height * scale) / 2;
          ctx.globalAlpha = 0.4;
          ctx.drawImage(bgImage, x, y, bgImage.width * scale, bgImage.height * scale);
          ctx.globalAlpha = 1.0;
        }

        drawNoise(1080, 1080, 0.05);

        const photoSize = 900;
        const photoX = (1080 - photoSize) / 2;
        const photoY = 50;

        ctx.fillStyle = '#D4AF37';
        ctx.fillRect(photoX + 25, photoY + 25, photoSize, photoSize);

        if (photo) {
          const size = Math.min(photo.width, photo.height);
          const startX = (photo.width - size) / 2;
          const startY = (photo.height - size) / 2;
          ctx.drawImage(photo, startX, startY, size, size, photoX, photoY, photoSize, photoSize);
        } else {
          ctx.fillStyle = '#F4F1EA';
          ctx.fillRect(photoX, photoY, photoSize, photoSize);
        }

        ctx.strokeStyle = '#FF6B6B';
        ctx.lineWidth = 12;
        ctx.strokeRect(photoX, photoY, photoSize, photoSize);

        ctx.fillStyle = '#D4AF37';
        ctx.font = '400 240px Anton, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.strokeStyle = '#011F26';
        ctx.lineWidth = 25;
        
        ctx.strokeText('HH GOA', 540, 1020);
        ctx.fillText('HH GOA', 540, 1020);

        ctx.fillStyle = '#FF6B6B';
        ctx.font = '400 180px Anton, sans-serif';
        ctx.strokeText('2026', 540, 1150);
        ctx.fillText('2026', 540, 1150);

      } else {
        canvas.width = 1080;
        canvas.height = 1350;

        if (bgImage) {
          const scale = Math.max(1080 / bgImage.width, 1350 / bgImage.height);
          const x = (1080 - bgImage.width * scale) / 2;
          const y = (1350 - bgImage.height * scale) / 2;
          ctx.drawImage(bgImage, x, y, bgImage.width * scale, bgImage.height * scale);
        } else {
          const grad = ctx.createLinearGradient(0, 0, 0, 1350);
          grad.addColorStop(0, '#FF4500'); 
          grad.addColorStop(0.5, '#FF6B6B'); 
          grad.addColorStop(1, '#6B4C9A'); 
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 1080, 1350);
        }

        drawNoise(1080, 1350, 0.04);

        ctx.fillStyle = '#8B5A2B'; 
        ctx.fillRect(20, 300, 20, 600); 
        
        const signs = [
          { text: 'BEACH', y: 350, w: 180, rot: -5 },
          { text: 'CODE', y: 480, w: 160, rot: 8 },
          { text: 'CHILL', y: 610, w: 170, rot: -3 }
        ];

        signs.forEach(sign => {
          ctx.save();
          ctx.translate(30, sign.y);
          ctx.rotate(sign.rot * Math.PI / 180);
          
          ctx.fillStyle = '#D2B48C'; 
          ctx.beginPath();
          ctx.moveTo(-10, -30);
          ctx.lineTo(sign.w, -30);
          ctx.lineTo(sign.w + 30, 0); 
          ctx.lineTo(sign.w, 30);
          ctx.lineTo(-10, 30);
          ctx.fill();
          ctx.strokeStyle = '#5C4033';
          ctx.lineWidth = 4;
          ctx.stroke();

          ctx.fillStyle = '#404040';
          ctx.beginPath(); ctx.arc(10, 0, 4, 0, Math.PI * 2); ctx.fill();

          ctx.fillStyle = '#3E2723';
          ctx.font = '700 32px "Space Grotesk", sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(sign.text, 25, 2);
          
          ctx.restore();
        });

        // 3D Header Typography "HACKER HOUSE" - Scaled down to prevent clipping
        const titleX = 540;
        const titleY = 220;
        ctx.font = '400 120px Anton, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        const extrusionLayers = 15;
        for (let i = extrusionLayers; i >= 0; i--) {
          ctx.fillStyle = i === 0 ? '#D4AF37' : '#011F26';
          ctx.fillText('HACKER HOUSE', titleX - i * 2, titleY + i * 2);
        }
        
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 6;
        ctx.strokeText('HACKER HOUSE', titleX, titleY);

        ctx.save();
        ctx.translate(titleX, titleY + 70);
        ctx.rotate(-4 * Math.PI / 180);
        ctx.fillStyle = '#FF6B6B'; 
        
        ctx.beginPath();
        ctx.moveTo(-130, -35);
        ctx.lineTo(130, -35);
        ctx.lineTo(110, 0);
        ctx.lineTo(130, 35);
        ctx.lineTo(-130, 35);
        ctx.lineTo(-110, 0);
        ctx.fill();
        ctx.strokeStyle = '#011F26';
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 40px sans-serif'; 
        ctx.fillText('गोवा', 0, 5);
        ctx.restore();

        const photoR = 300;
        const photoCX = 540;
        const photoCY = 620;

        ctx.fillStyle = '#011F26';
        ctx.beginPath();
        ctx.arc(photoCX + 15, photoCY + 15, photoR + 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#D4AF37'; 
        ctx.beginPath();
        ctx.arc(photoCX, photoCY, photoR + 25, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.beginPath();
        ctx.arc(photoCX, photoCY, photoR, 0, Math.PI * 2);
        ctx.clip();

        if (photo) {
          const size = Math.min(photo.width, photo.height);
          const startX = (photo.width - size) / 2;
          const startY = (photo.height - size) / 2;
          ctx.drawImage(photo, startX, startY, size, size, photoCX - photoR, photoCY - photoR, photoR * 2, photoR * 2);
        } else {
          ctx.fillStyle = '#F4F1EA';
          ctx.fillRect(photoCX - photoR, photoCY - photoR, photoR * 2, photoR * 2);
        }
        ctx.restore();
        
        ctx.strokeStyle = '#011F26';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(photoCX, photoCY, photoR, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.arc(photoCX, photoCY, photoR + 25, 0, Math.PI * 2);
        ctx.stroke();

        // Corner Badge "HH GOA 2026" - Repositioned even further to avoid overlap
        ctx.save();
        ctx.translate(920, 120);
        ctx.rotate(15 * Math.PI / 180);
        ctx.fillStyle = '#FF6B6B';
        ctx.beginPath();
        ctx.arc(0, 0, 70, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, 60, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 20px Anton, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HH GOA', 0, -8);
        ctx.fillText('2026', 0, 18);
        ctx.restore();

        const panelX = 80;
        const panelY = 960;
        const panelW = 920;
        const panelH = 280;

        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.roundRect(panelX + 15, panelY + 15, panelW, panelH, 20);
        ctx.fill();

        ctx.fillStyle = '#F4F1EA'; 
        ctx.beginPath();
        ctx.roundRect(panelX, panelY, panelW, panelH, 20);
        ctx.fill();
        ctx.strokeStyle = '#013220';
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(panelX + 15, panelY + 15, panelW - 30, panelH - 30, 10);
        ctx.stroke();

        const displayName = (name || 'YOUR NAME').toUpperCase();
        ctx.fillStyle = '#013220'; 
        ctx.fillRect(panelX - 20, panelY + 40, panelW - 200, 70);
        
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '400 50px Anton, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(displayName, panelX + 30, panelY + 78);

        const displayRole = (role || 'COASTLINE COMPILER').toUpperCase();
        ctx.fillStyle = '#FF4500';
        ctx.font = '700 24px "Space Grotesk", sans-serif';
        ctx.letterSpacing = '4px';
        ctx.fillText(displayRole, panelX + 30, panelY + 150);

        ctx.fillStyle = '#011F26';
        ctx.font = '600 20px "Space Grotesk", sans-serif';
        ctx.letterSpacing = '2px';
        ctx.fillText('DATE: 28-31 OCT 2026', panelX + 30, panelY + 200);
        ctx.fillText('LOC: GOA, INDIA', panelX + 30, panelY + 230);
        
        const hash = name ? name.split('').reduce((a,b)=>(((a<<5)-a)+b.charCodeAt(0))|0,0) : 1337;
        const idNum = Math.abs(hash).toString().padStart(6, '0').substring(0,6);
        ctx.fillStyle = '#D4AF37';
        ctx.textAlign = 'right';
        ctx.font = '700 24px "Space Grotesk", sans-serif';
        ctx.fillText(`ID: ${idNum}`, panelX + panelW - 240, panelY + 70);

        const qrSize = 160;
        const qrX = panelX + panelW - qrSize - 40;
        const qrY = panelY + 60;

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.fillRect(qrX - 15, qrY - 15, qrSize + 30, qrSize + 30);
        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 2;
        ctx.strokeRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20);

        if (qrCodeImg) {
          ctx.drawImage(qrCodeImg, qrX, qrY, qrSize, qrSize);
        } else {
          ctx.fillStyle = '#013220';
          ctx.fillRect(qrX, qrY, qrSize, qrSize);
        }

        ctx.fillStyle = '#011F26';
        ctx.font = '700 14px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.letterSpacing = '1px';
        ctx.fillText('SCAN TO CONNECT', qrX + qrSize/2, qrY + qrSize + 25);

        // Bottom Banner #FRAMEINGOA inset
        ctx.fillStyle = '#FF6B6B';
        ctx.beginPath();
        ctx.moveTo(30, 1270);
        ctx.lineTo(400, 1270);
        ctx.lineTo(370, 1295);
        ctx.lineTo(400, 1320);
        ctx.lineTo(30, 1320);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '400 40px Anton, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
        ctx.fillText('#FRAMEINGOA', 50, 1312);

        // Verified Builder Stamp instead of stat strip
        ctx.save();
        ctx.translate(900, 1300);
        ctx.rotate(-10 * Math.PI / 180);
        ctx.strokeStyle = 'rgba(1, 50, 32, 0.8)'; // Forest Green
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, 60, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 50, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.fillStyle = 'rgba(1, 50, 32, 0.8)';
        ctx.font = '700 16px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VERIFIED', 0, -10);
        ctx.fillText('BUILDER', 0, 10);
        ctx.restore();
      }
    };

    render();
  }, [format, photo, name, role, builderTitle, bgImage, qrCodeImg]);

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
    <div className="max-w-[1200px] mx-auto w-full min-h-screen lg:h-screen flex flex-col lg:flex-row gap-4 p-2 lg:p-4 lg:overflow-hidden relative z-20 items-center">
      
      {/* LEFT COLUMN: PAGE TITLE & CHECK-IN FORM */}
      <div className="flex-1 lg:w-1/2 flex flex-col justify-center w-full lg:max-w-md mx-auto pr-0 lg:pr-4 pb-4">
        
        {/* Simple Typography Title */}
        <div className="w-full flex justify-center mb-4 pt-2">
          <h1 
            className="font-anton text-[#D4AF37] text-center leading-[1.1] text-5xl sm:text-6xl max-w-sm" 
            style={{ 
              WebkitTextStroke: '2px #011F26', 
              textShadow: '3px 3px 0px #011F26', 
              letterSpacing: '0.02em' 
            }}
          >
            HACKER HOUSE GOA 2026
          </h1>
        </div>

        {/* Builder Check-In Sign */}
        <div className="w-full flex justify-center mb-2 mt-2">
          <div className="bg-[#8B5A2B] border-4 border-[#5C4033] shadow-lg rounded-sm transform -rotate-2 w-64 flex flex-col items-center relative">
              <div className="flex justify-between w-full px-8 -top-4 absolute">
                <div className="w-2 h-8 bg-[#3E2723] rounded-sm shadow-md" />
                <div className="w-2 h-8 bg-[#3E2723] rounded-sm shadow-md" />
              </div>
              <p className="font-anton text-[#F4F1EA] uppercase tracking-[0.1em] text-xl py-2 shadow-inner w-full text-center bg-[#8B5A2B] z-10 border-b-2 border-t-2 border-[#A0522D] shadow-[inset_0px_2px_4px_rgba(0,0,0,0.2)]">
                BUILDER CHECK-IN
              </p>
          </div>
        </div>

        {/* Beach Cafe Counter Wrap */}
        <div className="bg-[#8B5A2B] border-[#5C4033] border-4 rounded-lg p-3 shadow-2xl relative w-full max-w-md mx-auto">
          {/* Wood grain highlight */}
          <div className="absolute inset-0 bg-white opacity-5 rounded-lg pointer-events-none" />
          
          <div className="flex bg-[#A0522D] border-4 border-[#3E2723] rounded-md overflow-hidden shadow-inner mb-3 relative z-10">
            <button 
              onClick={() => setFormat('PFP')}
              className={`flex-1 py-2 px-2 text-sm font-anton uppercase tracking-wider transition-colors ${format === 'PFP' ? 'bg-[#D4AF37] text-[#013220]' : 'bg-transparent text-[#F4F1EA] hover:bg-[#8B5A2B]'}`}
            >
              YOUR PHOTO
            </button>
            <button 
              onClick={() => setFormat('CARD')}
              className={`flex-1 py-2 px-2 text-sm font-anton uppercase tracking-wider transition-colors ${format === 'CARD' ? 'bg-[#D4AF37] text-[#013220]' : 'bg-transparent text-[#F4F1EA] hover:bg-[#8B5A2B]'}`}
            >
              YOUR ID
            </button>
          </div>

          <div className="relative group mb-3 z-10">
            <label className="flex flex-col items-center justify-center w-full h-24 bg-[#F4F1EA] border-[3px] border-dashed border-[#D4AF37] hover:-translate-y-1 hover:shadow-lg transition-transform cursor-pointer rounded-sm group-hover:border-[#FF6B6B]">
              <div className="flex flex-col items-center justify-center pt-3 pb-4">
                <Camera className="w-8 h-8 mb-2 text-[#013220] group-hover:text-[#FF6B6B] transition-colors" />
                <p className="text-sm font-anton uppercase tracking-widest text-[#013220]">
                  {isProcessing ? "DEVELOPING..." : "SNAP / UPLOAD PHOTO"}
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

          {format === 'CARD' && (
            <div className="flex flex-col gap-2 relative z-10">
              <div>
                <label className="block text-xs font-anton text-[#F4F1EA] mb-1 uppercase tracking-widest drop-shadow-md">YOUR NAME</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="SATOSHI"
                  className="w-full bg-[#F4F1EA] border-2 border-[#D4AF37] rounded-sm px-3 py-2 outline-none focus:border-[#FF6B6B] font-space font-bold text-[#013220] placeholder:text-[#A0522D] uppercase shadow-inner"
                />
              </div>
              <div>
                <label className="block text-xs font-anton text-[#F4F1EA] mb-1 uppercase tracking-widest drop-shadow-md">WHAT DO YOU BUILD?</label>
                <input 
                  type="text" 
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="FRONTEND ENGINEER"
                  className="w-full bg-[#F4F1EA] border-2 border-[#D4AF37] rounded-sm px-3 py-2 outline-none focus:border-[#FF6B6B] font-space font-bold text-[#013220] placeholder:text-[#A0522D] uppercase shadow-inner"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: CANVAS & ACTIONS */}
      <div className="flex-1 lg:w-1/2 flex flex-col items-center justify-center lg:overflow-hidden pb-4 lg:pb-0 relative">
        <div className="relative w-full max-w-[380px] flex flex-col gap-4 items-center">
          
          <div className="relative w-[85%] sm:w-full">
            <div className="absolute inset-0 bg-[#011F26] transform translate-x-3 translate-y-3 pointer-events-none rounded-sm opacity-50" />
            <div className="relative border-8 border-[#F4F1EA] rounded-sm bg-[#F4F1EA]">
              <canvas 
                ref={canvasRef} 
                className="w-full h-auto max-w-full block"
                style={{ aspectRatio: format === 'PFP' ? '1/1' : '1080/1350' }}
              />
            </div>
          </div>

          {/* Wooden Signpost Action Bar - now relative in the column */}
          <div className="w-[85%] sm:w-full bg-[#8B5A2B] border-4 border-[#5C4033] rounded-xl p-4 shadow-xl relative mt-2">
            <div className="absolute top-2.5 left-4 w-3 h-3 bg-[#404040] rounded-full shadow-inner" />
            <div className="absolute top-2.5 right-4 w-3 h-3 bg-[#404040] rounded-full shadow-inner" />
            
            <div className="flex flex-col gap-3 mt-3">
              <div className="flex gap-3">
                <button 
                  onClick={handleDownload}
                  className="flex-1 bg-[#D2B48C] text-[#3E2723] border-b-4 border-[#A0522D] rounded-sm py-2 font-anton text-base uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#F4F1EA] active:border-b-0 active:translate-y-1 transition-all"
                >
                  <Download className="w-5 h-5" />
                  SAVE TICKET
                </button>
                <button 
                  onClick={handleShareX}
                  disabled={sharing}
                  className="flex-1 bg-[#FF6B6B] text-[#F4F1EA] border-b-4 border-[#A0522D] rounded-sm py-2 font-anton text-base uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#FF8080] active:border-b-0 active:translate-y-1 transition-all disabled:opacity-70"
                >
                  {sharing ? <Zap className="w-4 h-4 animate-pulse" /> : <Share2 className="w-4 h-4" />}
                  {sharing ? "POSTING..." : "SHARE TO X"}
                </button>
              </div>
              <button 
                onClick={handleCopyCaption}
                className="text-sm font-anton tracking-wider text-[#F4F1EA] hover:text-[#D4AF37] flex items-center justify-center gap-2 py-2 uppercase bg-[#5C4033] rounded-sm border-2 border-[#3E2723] active:bg-[#3E2723] transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "COPIED CAPTION!" : "COPY CAPTION"}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
