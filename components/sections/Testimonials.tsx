'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import {
  FaChevronLeft,
  FaChevronRight,
  FaQuoteLeft,
  FaStar,
} from 'react-icons/fa';
import type { TestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data: TestimonialsData;
}

export function Testimonials({ data }: TestimonialsProps) {
  const items = data.items;
  const visibleCount = 3;
  const hasSlider = items.length > visibleCount;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: hasSlider,
    align: 'start',
    slidesToScroll: 1,
    containScroll: false,
    dragFree: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) {
      return;
    }
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi || !hasSlider || isHovered) {
      return;
    }
    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 4500);
    return () => window.clearInterval(timer);
  }, [emblaApi, hasSlider, isHovered]);

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="w-full overflow-hidden bg-[var(--color-bg-soft)] py-8 lg:py-14"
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

        {/* Embla Infinite Loop Slider */}
        <div
          className="relative px-0 md:px-12"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {hasSlider && (
            <>
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous testimonial"
                className="hidden md:inline-flex absolute left-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full bg-white border border-[var(--color-border)] text-[var(--color-heading)] shadow-md hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] transition-colors"
              >
                <FaChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next testimonial"
                className="hidden md:inline-flex absolute right-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 items-center justify-center rounded-full bg-white border border-[var(--color-border)] text-[var(--color-heading)] shadow-md hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)] transition-colors"
              >
                <FaChevronRight className="h-4 w-4" />
              </button>
            </>
          )}

          <div ref={emblaRef} className="overflow-hidden py-2">
            <div className="flex items-stretch">
              {items.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="px-2.5 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.3333%] min-w-0 flex"
                >
                  <div className="w-full flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm">
                    <div>
                      <FaQuoteLeft className="h-8 w-8 text-[var(--color-primary)] mb-3.5" />
                      <p className="text-sm sm:text-[15px] text-[var(--color-text)] leading-[1.7]">
                        {item.quote}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[var(--color-border)] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[var(--color-border)]">
                          <Image
                            src={item.avatar}
                            alt={item.avatarAlt}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[var(--color-heading)] truncate">
                            {item.name}
                          </div>
                          <div className="text-xs text-[var(--color-text-muted)] truncate">
                            {item.city}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {Array.from({ length: item.rating }).map((_, sIdx) => (
                          <FaStar
                            key={sIdx}
                            className="h-4 w-4 text-[#f59e0b]"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {hasSlider && (
            <div className="mt-5 flex items-center justify-center gap-2">
              {items.map((item, idx) => (
                <button
                  key={`${item.name}-dot-${idx}`}
                  type="button"
                  aria-label={`Go to testimonial ${idx + 1}`}
                  onClick={() => emblaApi?.scrollTo(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    selectedIndex === idx
                      ? 'w-6 bg-[var(--color-primary)]'
                      : 'w-2.5 bg-[var(--color-border)] hover:bg-[var(--color-accent)]'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
