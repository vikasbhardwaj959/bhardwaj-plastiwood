import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Droplets, ShieldCheck, Bug, Clock, X } from 'lucide-react';
import { CATALOG_IMAGES } from '../data/images.js';

const COMPARISON_CARDS = [
  {
    id: 'water-damage',
    title: 'WATER DAMAGE',
    Icon: Droplets,
    traditional: 'Swells & Rots',
    plastiwood: '100% Waterproof',
  },
  {
    id: 'termites',
    title: 'TERMITES',
    Icon: Bug,
    traditional: 'High Risk',
    plastiwood: '100% Termite & Borer Proof',
  },
  {
    id: 'longevity',
    title: 'LONGEVITY',
    Icon: Clock,
    traditional: '3–5 Years',
    plastiwood: 'Lifetime Durability',
  },
];

export default function BeforeAfterSlider({
  beforeImage = CATALOG_IMAGES.showcases.kitchenBefore,
  afterImage = CATALOG_IMAGES.showcases.kitchenAfter,
}) {
  const containerRef = useRef(null);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [beforeError, setBeforeError] = useState(false);
  const [afterError, setAfterError] = useState(false);

  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, rawPct));
    setSliderPosition(clamped);
  }, []);

  const handleStart = useCallback(
    (clientX) => {
      setIsDragging(true);
      setHasInteracted(true);
      updateFromClientX(clientX);
    },
    [updateFromClientX]
  );

  useEffect(() => {
    if (!isDragging) return undefined;

    const onMouseMove = (e) => {
      updateFromClientX(e.clientX);
    };
    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        e.preventDefault();
        updateFromClientX(e.touches[0].clientX);
      }
    };
    const onEnd = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onEnd);
    window.addEventListener('touchcancel', onEnd);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onEnd);
      window.removeEventListener('touchcancel', onEnd);
    };
  }, [isDragging, updateFromClientX]);

  // Auto-demo sweep the first time the slider scrolls into view, so visitors
  // immediately notice it is interactive. Stops permanently on first interaction.
  useEffect(() => {
    if (hasInteracted) return undefined;
    const el = containerRef.current;
    if (!el || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    let cancelled = false;
    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || cancelled) return;
        const t0 = performance.now();
        const dur = 3400;
        const tick = (now) => {
          if (cancelled) return;
          const p = Math.min(1, (now - t0) / dur);
          setSliderPosition(50 + Math.sin(p * Math.PI * 2) * 24 * (1 - p * 0.35));
          if (p < 1) raf = requestAnimationFrame(tick);
          else setSliderPosition(50);
        };
        raf = requestAnimationFrame(tick);
        obs.disconnect();
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      obs.disconnect();
    };
  }, [hasInteracted]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setHasInteracted(true);
      setSliderPosition((prev) => Math.max(0, prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setHasInteracted(true);
      setSliderPosition((prev) => Math.min(100, prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setHasInteracted(true);
      setSliderPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setHasInteracted(true);
      setSliderPosition(100);
    }
  };

  return (
    <section
      id="transformation"
      aria-labelledby="transformation-heading"
      className="py-16 sm:py-20 bg-[#F4F1EC] border-b border-[#14191F]/10 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2
            id="transformation-heading"
            className="text-3xl sm:text-4xl font-bold text-[#14191F] tracking-tight text-balance"
          >
            Witness the Transformation
          </h2>
          <p className="text-sm sm:text-base text-[#5C646D] mt-3 leading-relaxed">
            Traditional Plywood vs. Bhardwaj Plastiwood PVC &amp; WPC Solution
          </p>
        </div>

        {/* Interactive Dual-Image Comparison Slider */}
        <div
          ref={containerRef}
          onMouseDown={(e) => handleStart(e.clientX)}
          className="relative aspect-[4/3] sm:aspect-[16/10] w-full max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-lg select-none bg-[#14191F] cursor-ew-resize"
          style={{ touchAction: isDragging ? 'none' : 'pan-y' }}
        >
          {/* After (Base / Right Image) */}
          {afterError ? (
            <div className="absolute inset-0 bg-gradient-to-br from-[#2C3540] to-[#14191F] flex items-center justify-center p-6 text-center text-[#F4F1EC]">
              <div>
                <ShieldCheck className="w-10 h-10 text-[#C88A3B] mx-auto mb-2" />
                <p className="font-semibold text-sm">After · Bhardwaj Plastiwood Kitchen</p>
                <p className="text-xs text-[#9DA6B0] mt-1">100% Waterproof &amp; Termite-Proof</p>
              </div>
            </div>
          ) : (
            <img
              src={afterImage}
              alt="Modern modular kitchen built with Bhardwaj Plastiwood waterproof PVC and WPC cabinets, white quartz countertop, and gold handles"
              draggable={false}
              referrerPolicy="no-referrer"
              onError={() => setAfterError(true)}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
          )}

          {/* Top-right After Badge */}
          <span className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#C88A3B] text-white text-[11px] sm:text-xs font-semibold shadow-md whitespace-nowrap">
            After · Bhardwaj Plastiwood
          </span>

          {/* Before (Left / Foreground Overlay Clipped via clipPath) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            {beforeError ? (
              <div className="absolute inset-0 bg-gradient-to-br from-[#3A352F] to-[#1F1C18] flex items-center justify-center p-6 text-center text-[#F4F1EC]">
                <div>
                  <Droplets className="w-10 h-10 text-[#9DA6B0] mx-auto mb-2" />
                  <p className="font-semibold text-sm">Before · Traditional Plywood Kitchen</p>
                  <p className="text-xs text-[#9DA6B0] mt-1">Water-damaged &amp; warped cabinetry</p>
                </div>
              </div>
            ) : (
              <img
                src={beforeImage}
                alt="Water-damaged, warped traditional plywood kitchen cabinets showing moisture swelling and wear"
                draggable={false}
                referrerPolicy="no-referrer"
                onError={() => setBeforeError(true)}
                className="w-full h-full object-cover"
              />
            )}

            {/* Top-left Before Badge */}
            <span className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#14191F]/90 text-white text-[11px] sm:text-xs font-semibold shadow-md whitespace-nowrap">
              Before · Traditional Plywood
            </span>
          </div>

          {/* Vertical Divider Line */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 w-[2px] bg-[#C88A3B] z-10 pointer-events-none shadow-[0_0_12px_rgba(20,25,31,0.55)]"
            style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
          />

          {/* Interactive Circular Drag Handle */}
          <button
            type="button"
            role="slider"
            aria-label="Compare traditional plywood and Bhardwaj Plastiwood kitchen"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(sliderPosition)}
            onKeyDown={handleKeyDown}
            onMouseDown={(e) => {
              e.stopPropagation();
              handleStart(e.clientX);
            }}
            onTouchStart={(e) => {
              if (e.touches && e.touches[0]) {
                e.stopPropagation();
                handleStart(e.touches[0].clientX);
              }
            }}
            className={`absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#14191F] border-2 border-[#C88A3B] rounded-full flex items-center justify-center cursor-ew-resize shadow-lg text-white focus:outline-none focus:ring-2 focus:ring-[#C88A3B] focus:ring-offset-2 focus:ring-offset-[#14191F] ${
              !hasInteracted ? 'bp-handle-pulse' : ''
            }`}
            style={{
              left: `${sliderPosition}%`,
              touchAction: 'none',
            }}
          >
            <ArrowLeft className="w-3.5 h-3.5 -mr-0.5" aria-hidden="true" />
            <ArrowRight className="w-3.5 h-3.5 -ml-0.5" aria-hidden="true" />
          </button>
        </div>

        {/* 3-Part Legend / Drag Hint Row */}
        <div className="max-w-5xl mx-auto mt-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-[#5C646D] text-center md:text-left">
            <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#5C646D] shrink-0" />
            <span>Traditional Plywood (Water Damaged &amp; Warping)</span>
          </div>

          <span className="inline-flex items-center gap-1.5 bg-white border border-gray-200 text-[#5C646D] text-xs sm:text-sm px-4 py-1.5 rounded-full shadow-sm whitespace-nowrap shrink-0">
            <span aria-hidden="true">←</span>
            <span>Drag slider to compare</span>
            <span aria-hidden="true">→</span>
          </span>

          <div className="flex items-center gap-2 text-[#C88A3B] font-medium text-center md:text-right">
            <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#C88A3B] shrink-0" />
            <span>Bhardwaj Plastiwood (100% Waterproof &amp; Termite-Proof)</span>
          </div>
        </div>

        {/* 3-Column Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-8">
          {COMPARISON_CARDS.map((card) => {
            const CardIcon = card.Icon;
            return (
              <div
                key={card.id}
                className="rounded-xl overflow-hidden shadow-sm border border-[#14191F]/10 bg-white flex flex-col"
              >
                <div className="bg-[#14191F] text-white py-3 px-4 rounded-t-xl font-bold uppercase tracking-wider text-xs flex items-center gap-2">
                  <CardIcon className="w-4 h-4 text-[#C88A3B] shrink-0" aria-hidden="true" />
                  <span>{card.title}</span>
                </div>

                <div className="p-4 sm:p-5 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-[#5C646D]">
                      <X className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
                      <span>Traditional Plywood</span>
                    </span>
                    <span className="font-medium text-[#5C646D] text-right">
                      {card.traditional}
                    </span>
                  </div>

                  <div className="border-t border-gray-100 my-2" />

                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-[#14191F] font-medium">
                      <Check className="w-4 h-4 text-[#C88A3B] shrink-0" aria-hidden="true" />
                      <span>Bhardwaj Plastiwood</span>
                    </span>
                    <span className="text-[#C88A3B] font-semibold text-right">
                      {card.plastiwood}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
