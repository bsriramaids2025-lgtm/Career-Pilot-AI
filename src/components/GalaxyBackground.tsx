import React, { useEffect, useRef, useState } from 'react';
import { ThemeMode } from '../types';

interface GalaxyBackgroundProps {
  themeMode: ThemeMode;
  variant?: 'login' | 'dashboard';
}

interface BackgroundStar {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  alpha: number;
  twinkleFreq: number;
  twinkleOffset: number;
  color: string;
  glowColor?: string;
  spikeSize?: number;
  hasSpikes?: boolean;
}

export const GalaxyBackground: React.FC<GalaxyBackgroundProps> = ({ 
  themeMode, 
  variant = 'dashboard' 
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoLoaded, setVideoLoaded] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  // Check user preference for reduced motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  // Ensure video autoplays smoothly
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {
        // Autoplay may be restricted on some devices until interaction; canvas fallback handles it
      });
    }
  }, [prefersReducedMotion]);

  // Subtle starfield & nebula canvas overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    window.addEventListener('resize', handleResize);

    let bgStars: BackgroundStar[] = [];

    const starColors = [
      { fill: '#ffffff', glow: 'rgba(255, 255, 255, 0.85)' },        // Diamond White
      { fill: '#7dd3fc', glow: 'rgba(56, 189, 248, 0.8)' },         // Electric Cyan
      { fill: '#38bdf8', glow: 'rgba(14, 165, 233, 0.85)' },        // Cosmic Azure
      { fill: '#818cf8', glow: 'rgba(129, 140, 248, 0.8)' },        // Celestial Blue/Violet
      { fill: '#f472b6', glow: 'rgba(244, 114, 182, 0.85)' },       // Rosette Magenta
      { fill: '#fde047', glow: 'rgba(250, 204, 21, 0.85)' },        // Golden Solar
      { fill: '#e879f9', glow: 'rgba(232, 121, 249, 0.8)' },        // Deep Orchid
    ];

    const brightStarColors = [
      { fill: '#6366f1', glow: 'rgba(99, 102, 241, 0.2)' },
      { fill: '#0ea5e9', glow: 'rgba(14, 165, 233, 0.2)' },
      { fill: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.2)' },
    ];

    const initStars = () => {
      bgStars = [];
      const isLogin = variant === 'login';
      // Balanced star count to complement the video without clutter
      const count = isLogin 
        ? Math.min(180, Math.floor((width * height) / 8000))
        : Math.min(120, Math.floor((width * height) / 12000));

      const palette = themeMode === 'dark' ? starColors : brightStarColors;

      for (let i = 0; i < count; i++) {
        const isHero = i < 6 && themeMode === 'dark';
        const colorItem = palette[Math.floor(Math.random() * palette.length)];

        const radius = isHero
          ? Math.random() * 0.6 + 2.0
          : Math.random() * 0.5 + 0.5;

        const baseAlpha = themeMode === 'dark'
          ? (isHero ? 0.9 : Math.random() * 0.35 + 0.2)
          : Math.random() * 0.15 + 0.05;

        bgStars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius,
          baseAlpha,
          alpha: baseAlpha,
          twinkleFreq: Math.random() * 0.02 + 0.008,
          twinkleOffset: Math.random() * Math.PI * 2,
          color: colorItem.fill,
          glowColor: colorItem.glow,
          hasSpikes: isHero,
          spikeSize: isHero ? Math.random() * 8 + 10 : undefined,
        });
      }
    };

    initStars();

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      // Render subtle twinkling stars overlay
      for (let i = 0; i < bgStars.length; i++) {
        const star = bgStars[i];

        const alphaShift = Math.sin(frame * star.twinkleFreq + star.twinkleOffset) * 0.2;
        star.alpha = Math.max(0.08, Math.min(1.0, star.baseAlpha + alphaShift));

        ctx.save();
        ctx.globalAlpha = star.alpha;

        if (star.hasSpikes && star.spikeSize && star.glowColor && themeMode === 'dark') {
          const s = star.spikeSize * (0.85 + Math.sin(frame * star.twinkleFreq * 1.5) * 0.15);

          // Star Core Halo
          const heroHalo = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, s * 1.5);
          heroHalo.addColorStop(0, star.color);
          heroHalo.addColorStop(0.3, star.glowColor);
          heroHalo.addColorStop(1, 'transparent');
          ctx.fillStyle = heroHalo;
          ctx.beginPath();
          ctx.arc(star.x, star.y, s * 1.5, 0, Math.PI * 2);
          ctx.fill();

          // 4-Point cross flare
          ctx.strokeStyle = star.glowColor;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(star.x - s, star.y);
          ctx.lineTo(star.x + s, star.y);
          ctx.moveTo(star.x, star.y - s);
          ctx.lineTo(star.x, star.y + s);
          ctx.stroke();
        } else if (star.radius > 1.3 && star.glowColor && themeMode === 'dark') {
          const halo = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.radius * 3);
          halo.addColorStop(0, star.glowColor);
          halo.addColorStop(1, 'transparent');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 3, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = star.color;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [themeMode, variant]);

  // Video Opacity Calculation
  // Login: Dark ~0.60, Bright ~0.22
  // Dashboard: Dark ~0.24, Bright ~0.08 (Subtle atmospheric feel where ML data is primary)
  const isLogin = variant === 'login';
  const videoOpacity = themeMode === 'dark'
    ? (isLogin ? 0.62 : 0.24)
    : (isLogin ? 0.22 : 0.08);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Deep Space Base Background Gradient */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          themeMode === 'dark'
            ? 'bg-gradient-to-b from-[#020512] via-[#04081c] to-[#030614] opacity-100'
            : 'bg-gradient-to-b from-[#f8faff] via-[#f1f5fd] to-[#edf2fc] opacity-100'
        }`}
      />

      {/* 2. Full-Screen Looping Galaxy Video */}
      <video
        ref={videoRef}
        src="/videos/careerpilot-galaxy.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onLoadedData={() => setVideoLoaded(true)}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-1000"
        style={{
          opacity: prefersReducedMotion ? 0 : videoOpacity,
          willChange: 'opacity',
        }}
      />

      {/* 3. Dark/Bright Tint Overlay to prioritize Text & Cards over Video */}
      <div
        className={`absolute inset-0 transition-all duration-700 pointer-events-none ${
          themeMode === 'dark'
            ? isLogin
              ? 'bg-gradient-to-b from-slate-950/40 via-slate-950/50 to-slate-950/70'
              : 'bg-gradient-to-b from-[#020512]/80 via-[#04081c]/75 to-[#030614]/85'
            : isLogin
            ? 'bg-white/80 backdrop-blur-[2px]'
            : 'bg-white/90 backdrop-blur-[1px]'
        }`}
      />

      {/* 4. Atmospheric Cosmic Radial Ambient Light Blurs */}
      <div
        className={`absolute -top-32 -left-32 w-[650px] h-[650px] rounded-full blur-[170px] pointer-events-none transition-all duration-700 ${
          themeMode === 'dark' ? 'bg-indigo-600/15' : 'bg-indigo-300/15'
        }`}
      />
      <div
        className={`absolute top-1/4 -right-32 w-[700px] h-[700px] rounded-full blur-[180px] pointer-events-none transition-all duration-700 ${
          themeMode === 'dark' ? 'bg-cyan-500/12' : 'bg-sky-300/15'
        }`}
      />
      <div
        className={`absolute -bottom-32 left-1/4 w-[600px] h-[600px] rounded-full blur-[170px] pointer-events-none transition-all duration-700 ${
          themeMode === 'dark' ? 'bg-fuchsia-600/10' : 'bg-purple-300/10'
        }`}
      />

      {/* 5. Sparkling Starfield Canvas Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full pointer-events-none" />
    </div>
  );
};
