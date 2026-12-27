import React, { useCallback, useRef, useState } from 'react';
import { ComparisonSpec } from '../types/portfolio';
import { ArtworkPlate } from './ArtworkPlate';

interface ComparisonApertureProps {
  comparison: ComparisonSpec;
  indexCode: string;
  imageSrc: string;
  imageAlt: string;
}

/**
 * Interactive before/after institutional transformation slider.
 */
export const ComparisonAperture: React.FC<ComparisonApertureProps> = ({
  comparison,
  indexCode,
  imageSrc,
  imageAlt,
}) => {
  const [split, setSplit] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(10, Math.min(90, Math.round(pct * 10) / 10)));
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplit((s) => Math.max(10, s - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplit((s) => Math.min(90, s + 4));
    }
  };

  return (
    <section className="my-12 rounded-xl border border-line bg-surface p-5 sm:p-7 shadow-sm">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-medium">
            Before &amp; After Review · {split.toFixed(0)}%
          </span>
          <h3 className="font-display text-2xl font-semibold mt-1 tracking-tight text-ink">
            {comparison.title}
          </h3>
        </div>
        <p className="text-xs text-muted max-w-md leading-relaxed">
          {comparison.caption}
        </p>
      </div>

      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`Before and after comparison for ${comparison.title}`}
        aria-valuemin={10}
        aria-valuemax={90}
        aria-valuenow={Math.round(split)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onKeyDown={onKeyDown}
        className="relative h-[360px] sm:h-[420px] w-full rounded-lg overflow-hidden select-none touch-none border border-line cursor-ew-resize focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {/* AFTER Layer */}
        <div className="absolute inset-0 bg-navy-deep text-white">
          <ArtworkPlate
            imageSrc={imageSrc}
            imageAlt={imageAlt}
            index={indexCode}
            mode="photograph"
            className="w-full h-full"
          />

          <div className="absolute inset-0 p-5 sm:p-7 flex flex-col justify-between pointer-events-none">
            <div className="ml-auto bg-navy-deep/85 backdrop-blur-md px-4 py-2.5 rounded-lg border border-white/15 text-right max-w-xs">
              <span className="font-mono text-[10px] tracking-wider text-amber-300 uppercase block">
                {comparison.afterLabel}
              </span>
              <span className="text-xs text-white/85 mt-0.5 block">
                {comparison.afterSubtitle}
              </span>
            </div>

            <div className="ml-auto max-w-sm bg-navy-deep/85 backdrop-blur-md border border-white/15 rounded-lg p-4 text-right space-y-2">
              <div className="font-display text-sm font-semibold text-white">
                Modernized Standard
              </div>
              <ul className="space-y-1 text-xs text-white/80">
                {comparison.afterPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* BEFORE Layer */}
        <div
          className="absolute inset-0 bg-elevated text-ink"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <ArtworkPlate
            imageSrc={imageSrc}
            imageAlt={imageAlt}
            index={indexCode}
            mode="blueprint"
            className="w-full h-full"
          />

          <div className="absolute inset-0 p-5 sm:p-7 flex flex-col justify-between pointer-events-none">
            <div className="bg-surface/95 backdrop-blur-md px-4 py-2.5 rounded-lg border border-line max-w-xs shadow-sm">
              <span className="font-mono text-[10px] tracking-wider text-muted uppercase block">
                {comparison.beforeLabel}
              </span>
              <span className="text-xs text-ink mt-0.5 block">
                {comparison.beforeSubtitle}
              </span>
            </div>

            <div className="max-w-sm bg-surface/95 backdrop-blur-md border border-line rounded-lg p-4 space-y-2 shadow-sm">
              <div className="font-display text-sm font-semibold text-ink">
                Legacy Baseline
              </div>
              <ul className="space-y-1 text-xs text-muted">
                {comparison.beforePoints.map((pt, i) => (
                  <li key={i}>
                    <span className="text-accent font-mono mr-2">0{i + 1}</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Slider Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-accent pointer-events-none z-20"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 px-2.5 py-1.5 rounded-full bg-navy text-white border border-accent shadow-lg font-mono text-[10px] flex items-center gap-1">
            <span>◀</span>
            <span>▶</span>
          </div>
        </div>
      </div>

      <div className="mt-3.5 flex items-center justify-between text-xs text-muted">
        <button
          type="button"
          onClick={() => setSplit(80)}
          className="hover:text-ink transition-colors font-medium text-[11px]"
        >
          Compare Legacy Baseline
        </button>
        <span className="hidden sm:inline text-[11px]">
          Drag divider or use arrow keys
        </span>
        <button
          type="button"
          onClick={() => setSplit(20)}
          className="hover:text-ink transition-colors font-medium text-[11px]"
        >
          View Modernized Outcome
        </button>
      </div>
    </section>
  );
};
