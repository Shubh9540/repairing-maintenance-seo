'use client';

import { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import type { FaqData } from '@/types/templates.types';

interface FaqProps {
  data: FaqData;
}

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-5xl mx-auto mb-8 lg:mb-10 space-y-2.5">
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

          <p className="max-w-2xl mx-auto text-base sm:text-[18px] text-[var(--color-text-muted)] leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* 2-Column Equal-Height Layout: Left Support Card + Right Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-4 relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-7 sm:p-8 flex flex-col items-center justify-center text-center">
            {/* Subtle bottom-left decorative curve matching screenshot */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-[#e3f1fa]"
            />

            {/* Soft rounded backdrop + Large Dual Speech-Bubble SVG */}
            <div className="relative z-10 mb-5 flex items-center justify-center rounded-3xl bg-[#e6f6fb] px-6 py-4">
              <svg
                aria-hidden="true"
                viewBox="0 0 120 92"
                fill="none"
                className="h-24 w-32"
              >
                {/* Back right chat bubble */}
                <path
                  d="M66 30c15.5 0 28 9.8 28 22 0 5.3-2.4 10.2-6.4 14l3.2 10.5-11.2-4.6c-4.1 1.4-8.7 2.1-13.6 2.1-15.5 0-28-9.8-28-22s12.5-22 28-22Z"
                  fill="#ffffff"
                  stroke="#067a99"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M57 49h18M57 57h11"
                  stroke="#067a99"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx="74" cy="57" r="2" fill="#14b4d8" />

                {/* Front left question bubble */}
                <path
                  d="M46 10c-16.6 0-30 10.6-30 23.6 0 6.1 2.9 11.7 7.8 15.9L20 62l12.8-5.4c4.1 1.4 8.5 2.1 13.2 2.1 16.6 0 30-10.6 30-23.6S62.6 10 46 10Z"
                  fill="#ffffff"
                  stroke="#067a99"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M39.5 26.8c0-3.7 3-6.3 6.8-6.3 3.8 0 6.7 2.4 6.7 5.8 0 2.8-1.8 4.4-4.2 5.9-1.9 1.2-2.8 2.2-2.8 4.3v1"
                  stroke="#067a99"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                <circle cx="46" cy="43.5" r="2.2" fill="#067a99" />
              </svg>
            </div>

            <h3 className="relative z-10 text-[28px] sm:text-[32px] font-extrabold leading-tight text-[var(--color-heading)]">
              <span className="block">{data.sideCard.titleLine1}</span>
              <span className="block text-[var(--color-primary)]">
                {data.sideCard.titleAccent}
              </span>
            </h3>

            <p className="relative z-10 mt-3 max-w-[260px] text-[15px] sm:text-base text-[var(--color-text)] leading-relaxed">
              {data.sideCard.description}
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-between gap-3.5">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={`${item.question}-${idx}`}
                  className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-white shadow-sm"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className={`w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-base sm:text-[17px] font-bold transition-colors ${
                      isOpen
                        ? 'bg-[var(--color-primary-soft)]/70 text-[var(--color-heading)]'
                        : 'bg-white text-[var(--color-heading)] hover:bg-[var(--color-bg-soft)]'
                    }`}
                  >
                    <span>{item.question}</span>
                    <span className="shrink-0 text-[var(--color-text-muted)]">
                      {isOpen ? (
                        <FaChevronUp className="h-4 w-4 text-[var(--color-primary)]" />
                      ) : (
                        <FaChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 py-4 text-[15px] sm:text-base text-[var(--color-text)] leading-[1.7] border-t border-[var(--color-border)] bg-white">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
