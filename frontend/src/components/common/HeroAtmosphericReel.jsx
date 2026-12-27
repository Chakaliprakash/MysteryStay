import React, { useEffect, useState } from 'react';
import { Play, Pause } from 'lucide-react';

const REEL_SCENES = [
  {
    src: '/assets/hero-architecture.jpg',
    alt: 'Twilight luxury boutique hotel',
    origin: 'center 42%',
  },
  {
    src: '/assets/showcase-coastal.jpg',
    alt: 'Coastal cliffside infinity villa',
    origin: '60% 45%',
  },
  {
    src: '/assets/showcase-heritage.jpg',
    alt: 'Royal heritage palace courtyard',
    origin: '40% 48%',
  },
];

const SCENE_DURATION_MS = 6500;

/**
 * Atmospheric looping hero background reel.
 * - Automatically plays `/assets/hero-loop.mp4` if a Google Flow / Veo export is dropped there.
 * - Otherwise seamlessly runs a GPU-accelerated Ken Burns crossfade loop across luxury scenes.
 * - Respects `prefers-reduced-motion` and exposes a minimal play/pause control.
 */
export const HeroAtmosphericReel = ({ videoSrc = '/assets/hero-loop.mp4' }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });
  const [hasVideoFile, setHasVideoFile] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REEL_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Plug-and-play Google Flow / Veo MP4 layer (gracefully hidden if file isn't present yet) */}
      {hasVideoFile && (
        <video
          key={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={() => setHasVideoFile(false)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            playing ? 'opacity-45' : 'opacity-25'
          }`}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      {/* Smooth Ken Burns looping photographic reel (always visible fallback / underlay) */}
      {!hasVideoFile &&
        REEL_SCENES.map((scene, idx) => {
          const isActive = idx === activeIndex;
          return (
            <img
              key={scene.src}
              src={scene.src}
              alt={scene.alt}
              style={{ transformOrigin: scene.origin }}
              className={`absolute inset-0 w-full h-full object-cover will-change-transform transition-opacity duration-[1800ms] ease-in-out ${
                isActive ? 'opacity-40' : 'opacity-0'
              } ${isActive && playing ? 'hero-ken-burns' : ''}`}
            />
          );
        })}

      {/* Deep Forest Green & Obsidian cinematic vignette so headline stays crisp & WCAG AA */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(20, 37, 31, 0.35) 0%, rgba(12, 24, 20, 0.82) 72%, rgba(8, 16, 13, 0.94) 100%)',
        }}
      />

      {/* Subtle sweeping champagne gold light sheen */}
      {playing && (
        <div
          className="absolute inset-0 hero-light-sweep opacity-25 mix-blend-screen"
          style={{
            background:
              'linear-gradient(115deg, transparent 30%, rgba(198, 166, 107, 0.45) 50%, transparent 70%)',
          }}
        />
      )}

      {/* Minimal Scene Indicator + Play/Pause Toggle */}
      <div className="absolute top-3 right-4 sm:top-4 sm:right-6 z-20 flex items-center gap-2 pointer-events-auto">
        {!hasVideoFile && (
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/15">
            {REEL_SCENES.map((_, idx) => (
              <span
                key={idx}
                className={`h-1 rounded-full transition-all duration-500 ${
                  idx === activeIndex ? 'w-4 bg-[#DFCA9E]' : 'w-1.5 bg-white/35'
                }`}
              />
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause ambient hero reel' : 'Play ambient hero reel'}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/35 hover:bg-black/55 backdrop-blur-md border border-[#C6A66B]/40 text-[#DFCA9E] text-[0.65rem] font-bold uppercase tracking-wider transition-colors"
        >
          {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          <span>{playing ? 'Reel Live' : 'Paused'}</span>
        </button>
      </div>
    </div>
  );
};

export default HeroAtmosphericReel;
