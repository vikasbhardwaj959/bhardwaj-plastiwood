import React, { useEffect, useState } from 'react';

// Set to true during testing to replay the opening louver animation on every refresh
const REPLAY_ON_REFRESH = false;
const SESSION_KEY = 'bp_preloader_seen';

export default function Preloader() {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    if (REPLAY_ON_REFRESH) return 'intro';
    try {
      return window.sessionStorage.getItem(SESSION_KEY) ? 'done' : 'intro';
    } catch {
      return 'intro';
    }
  });

  const [reducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [shouldPlay] = useState(() => phase === 'intro');

  useEffect(() => {
    if (!shouldPlay) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    if (reducedMotion) {
      const fadeTimer = window.setTimeout(() => {
        setPhase('exit');
        document.body.style.overflow = previousOverflow;
      }, 220);
      const unmountTimer = window.setTimeout(() => {
        setPhase('done');
      }, 600);
      return () => {
        window.clearTimeout(fadeTimer);
        window.clearTimeout(unmountTimer);
        document.body.style.overflow = previousOverflow;
      };
    }

    const exitTimer = window.setTimeout(() => {
      setPhase('exit');
      document.body.style.overflow = previousOverflow;
    }, 1800);

    const unmountTimer = window.setTimeout(() => {
      setPhase('done');
    }, 2480);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [shouldPlay, reducedMotion]);

  if (phase === 'done') return null;

  const isExiting = phase === 'exit';

  return (
    <div
      role="status"
      aria-label="Loading Bhardwaj Plastiwood"
      aria-hidden={isExiting}
      className={`fixed inset-0 z-[9999] w-full h-[100dvh] overflow-hidden flex items-center justify-center ${
        isExiting ? 'pointer-events-none' : ''
      } ${reducedMotion ? 'bp-preloader-reduced' : ''}`}
      style={
        reducedMotion
          ? {
              backgroundColor: '#14191F',
              opacity: isExiting ? 0 : 1,
              transition: 'opacity 360ms ease',
            }
          : undefined
      }
    >
      {/* Left symmetrical louver door panel */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="bp-louver-panel absolute inset-y-0 left-0 w-1/2 bg-[#14191F] border-r border-[#C88A3B]/15"
          style={{
            transform: isExiting ? 'translateX(-100%)' : 'translateX(0%)',
            transition: 'transform 640ms cubic-bezier(0.76, 0, 0.24, 1)',
            willChange: 'transform',
          }}
        />
      )}

      {/* Right symmetrical louver door panel */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="bp-louver-panel absolute inset-y-0 right-0 w-1/2 bg-[#14191F] border-l border-[#C88A3B]/15"
          style={{
            transform: isExiting ? 'translateX(100%)' : 'translateX(0%)',
            transition: 'transform 640ms cubic-bezier(0.76, 0, 0.24, 1)',
            willChange: 'transform',
          }}
        />
      )}

      {/* Center brand mark & wordmark */}
      <div
        className="relative z-10 flex flex-col items-center px-4 text-center max-w-full"
        style={{
          opacity: isExiting ? 0 : 1,
          transform: isExiting ? 'scale(0.96)' : 'scale(1)',
          transition: 'opacity 260ms ease, transform 300ms ease',
        }}
      >
        {/* Geometric architectural frame + BP louver monogram */}
        <svg
          width="88"
          height="88"
          viewBox="0 0 88 88"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-16 h-16 sm:w-[88px] sm:h-[88px] mb-5 sm:mb-6"
          aria-hidden="true"
        >
          {/* Outer architectural frame */}
          <rect
            x="8"
            y="8"
            width="72"
            height="72"
            stroke="#C88A3B"
            strokeWidth="1.75"
            className="bp-draw-frame"
            pathLength="100"
          />
          {/* Inner corner tick lines */}
          <rect
            x="16"
            y="16"
            width="56"
            height="56"
            stroke="#C88A3B"
            strokeOpacity="0.45"
            strokeWidth="1"
            className="bp-draw-inner"
            pathLength="100"
          />
          {/* Three vertical louver strokes */}
          <line
            x1="31"
            y1="26"
            x2="31"
            y2="62"
            stroke="#C88A3B"
            strokeWidth="2.5"
            strokeLinecap="square"
            className="bp-draw-louver-1"
            pathLength="100"
          />
          <line
            x1="44"
            y1="22"
            x2="44"
            y2="66"
            stroke="#F4F1EC"
            strokeWidth="2.5"
            strokeLinecap="square"
            className="bp-draw-louver-2"
            pathLength="100"
          />
          <line
            x1="57"
            y1="26"
            x2="57"
            y2="62"
            stroke="#C88A3B"
            strokeWidth="2.5"
            strokeLinecap="square"
            className="bp-draw-louver-3"
            pathLength="100"
          />
          {/* Subtle crisp BP monogram below center stroke via geometric accents */}
          <text
            x="44"
            y="78"
            textAnchor="middle"
            fill="#C88A3B"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="3"
            fontFamily="Plus Jakarta Sans, sans-serif"
            className="bp-tagline-fade"
          >
            BP
          </text>
        </svg>

        {/* Wordmark reveal mask */}
        <div className="overflow-hidden max-w-full">
          <div className="bp-wordmark-rise font-display font-extrabold uppercase text-[#F4F1EC] text-[15px] min-[360px]:text-lg sm:text-2xl md:text-3xl tracking-[0.12em] min-[360px]:tracking-[0.18em] sm:tracking-[0.28em] whitespace-nowrap leading-tight">
            Bhardwaj Plastiwood
          </div>
        </div>

        {/* Expanding gold hairline divider */}
        <div
          aria-hidden="true"
          className="bp-divider-expand h-[1px] w-36 sm:w-56 bg-[#C88A3B] my-3 sm:my-4 origin-center"
        />

        {/* Tagline */}
        <p className="bp-tagline-fade text-[10px] sm:text-xs font-medium uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#9DA6B0] whitespace-nowrap">
          PVC · WPC · uPVC Solutions · Est. 2017
        </p>

        {/* Razor-thin progress bar */}
        <div
          aria-hidden="true"
          className="mt-5 sm:mt-6 w-44 sm:w-64 h-[2px] bg-[#2C3540] overflow-hidden rounded-full"
        >
          <div className="bp-progress-fill h-full bg-[#C88A3B] origin-left" />
        </div>
      </div>
    </div>
  );
}
