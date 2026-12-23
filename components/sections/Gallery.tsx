'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';
import type { GalleryData } from '@/types/templates.types';

interface GalleryProps {
  data: GalleryData;
}

export function Gallery({ data }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = data.items;
  const featuredItem = items[0];
  const gridItems = items.slice(1);

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + items.length) % items.length;
    });
  }, [items.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % items.length;
    });
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      id="gallery"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10 space-y-2.5">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1.5px] w-10 bg-[var(--color-primary)]" />
            <span className="text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[var(--color-text-muted)]">
              {data.eyebrow}
            </span>
            <span className="h-[1.5px] w-10 bg-[var(--color-primary)]" />
          </div>

          <h2 className="text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold leading-[1.15] tracking-tight text-[var(--color-heading)]">
            <span>{data.titleDark} </span>
            <span className="text-[var(--color-primary)]">
              {data.titleAccent}
            </span>
          </h2>

          <p className="text-base sm:text-[18px] text-[var(--color-text-muted)] leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* Asymmetric 7-Photo Gallery Grid matching Screenshot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
          {featuredItem && (
            <button
              type="button"
              onClick={() => setActiveIndex(0)}
              aria-label={`View ${featuredItem.caption}`}
              className="group relative lg:col-span-4 h-[260px] sm:h-[320px] lg:h-[354px] w-full overflow-hidden rounded-xl border border-[var(--color-border)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
            >
              <Image
                src={featuredItem.image}
                alt={featuredItem.alt}
                fill
                unoptimized
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          )}

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {gridItems.map((item, idx) => (
              <button
                key={`${item.image}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx + 1)}
                aria-label={`View ${item.caption}`}
                className="group relative h-[140px] sm:h-[170px] w-full overflow-hidden rounded-xl border border-[var(--color-border)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activeIndex !== null && items[activeIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={items[activeIndex].caption}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[var(--color-primary-deep)] shadow-2xl"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close gallery modal"
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[var(--color-primary)] transition-colors"
            >
              <FaTimes className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[var(--color-primary)] transition-colors"
            >
              <FaChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[var(--color-primary)] transition-colors"
            >
              <FaChevronRight className="h-4 w-4" />
            </button>

            <div className="relative h-[55vh] sm:h-[68vh] w-full bg-black">
              <Image
                src={items[activeIndex].image}
                alt={items[activeIndex].alt}
                fill
                unoptimized
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-3 text-sm text-white/90">
              <span className="font-medium truncate">
                {items[activeIndex].caption}
              </span>
              <span className="shrink-0 text-xs text-white/70">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

