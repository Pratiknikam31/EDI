import React, { useState, useRef, useEffect } from 'react';

const HeroVideoBackground = ({
  videoSrc = '/videos/hero-wellness.mp4',
  posterSrc = '/videos/hero-poster.jpg',
  children
}) => {
  const [videoError, setVideoError] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.85; // Calmer, serene nature tempo
    }
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-slate-950">
      {/* Background Media Container */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Poster / Fallback Image (always rendered with smooth fade) */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000"
          style={{
            backgroundImage: `url(${posterSrc})`,
            filter: 'brightness(0.85) saturate(1.1)'
          }}
        />

        {/* Video Element */}
        {!videoError && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={posterSrc}
            onLoadedData={() => setVideoLoaded(true)}
            onError={() => setVideoError(true)}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${videoLoaded ? 'opacity-70' : 'opacity-0'
              }`}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        )}

        {/* Cinematic Multi-Layer Gradient Overlays */}
        {/* Primary horizontal gradient: Deep Slate to Teal to Emerald */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-teal-950/70 to-emerald-950/80 mix-blend-multiply" />

        {/* Vertical gradient: Top header blend to dark bottom container */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/30 to-slate-950/95" />

        {/* Subtle radial aura for glowing depth */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: 'radial-gradient(ellipse at 50% 30%, rgba(20, 184, 166, 0.35) 0%, rgba(15, 23, 42, 0) 70%)'
          }}
        />

        {/* Delicate noise/grid texture layer */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default HeroVideoBackground;
