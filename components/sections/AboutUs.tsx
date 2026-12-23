import Image from 'next/image';
import type { AboutUsData, AboutUsHighlight } from '@/types/templates.types';

interface AboutUsProps {
  data: AboutUsData;
}

function renderHighlightIcon(icon: AboutUsHighlight['icon']) {
  switch (icon) {
    case 'technicians':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          fill="none"
          className="h-12 w-12"
        >
          <path
            d="M21.4 6.5h5.2l1 4.1a13.2 13.2 0 0 1 3.3 1.4l3.6-2.2 3.7 3.7-2.2 3.6c.6 1 1 2.1 1.4 3.3l4.1 1v5.2l-4.1 1a13.2 13.2 0 0 1-1.4 3.3l2.2 3.6-3.7 3.7-3.6-2.2a13.2 13.2 0 0 1-3.3 1.4l-1 4.1h-5.2l-1-4.1a13.2 13.2 0 0 1-3.3-1.4l-3.6 2.2-3.7-3.7 2.2-3.6a13.2 13.2 0 0 1-1.4-3.3l-4.1-1v-5.2l4.1-1a13.2 13.2 0 0 1 1.4-3.3l-2.2-3.6 3.7-3.7 3.6 2.2c1-.6 2.1-1 3.3-1.4l1-4.1Z"
            stroke="#069ec2"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle
            cx="24"
            cy="24"
            r="7.5"
            stroke="#14b4d8"
            strokeWidth="2.2"
          />
          <path
            d="m20.5 24.2 2.4 2.4 4.8-4.8"
            stroke="#069ec2"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'parts':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          fill="none"
          className="h-12 w-12"
        >
          <path
            d="M24 7.5c2 0 3.3 1.4 4.8 1.9 1.6.5 3.3-.2 4.6.9 1.3 1 1.4 2.9 2.3 4.2.9 1.3 2.7 2 3.1 3.5.4 1.5-.7 3.1-.7 4.7s1.1 3.2.7 4.7c-.4 1.5-2.2 2.2-3.1 3.5-.9 1.3-1 3.2-2.3 4.2-1.3 1.1-3 .4-4.6.9-1.5.5-2.8 1.9-4.8 1.9s-3.3-1.4-4.8-1.9c-1.6-.5-3.3.2-4.6-.9-1.3-1-1.4-2.9-2.3-4.2-.9-1.3-2.7-2-3.1-3.5-.4-1.5.7-3.1.7-4.7s-1.1-3.2-.7-4.7c.4-1.5 2.2-2.2 3.1-3.5.9-1.3 1-3.2 2.3-4.2 1.3-1.1 3-.4 4.6-.9 1.5-.5 2.8-1.9 4.8-1.9Z"
            stroke="#0e223d"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="m16.5 34.5-2 7.5 5.5-2.5 4 4"
            stroke="#0e223d"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m31.5 34.5 2 7.5-5.5-2.5-4 4"
            stroke="#0e223d"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m19.2 23 3.4 3.4 6.4-6.4"
            stroke="#069ec2"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'turnaround':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          fill="none"
          className="h-12 w-12"
        >
          <circle
            cx="24"
            cy="24"
            r="16.5"
            stroke="#069ec2"
            strokeWidth="2.6"
          />
          <path
            d="M25.5 13 17.5 25.5h6.3L22.2 35l8.8-12.5h-6.2L25.5 13Z"
            stroke="#0e223d"
            strokeWidth="2.2"
            strokeLinejoin="round"
            fill="#14b4d8"
            fillOpacity="0.18"
          />
        </svg>
      );
  }
}

export function AboutUs({ data }: AboutUsProps) {
  const accentWords = data.titleAccent.split(' ');
  const firstDarkWord = accentWords.length > 2 ? accentWords[0] : '';
  const cyanPart =
    accentWords.length > 2 ? accentWords.slice(1).join(' ') : data.titleAccent;

  return (
    <section
      id="about"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
          {/* Left Column: Clean Rounded Technician Image */}
          <div className="lg:col-span-6">
            <div className="relative h-[280px] sm:h-[360px] lg:h-[420px] w-full overflow-hidden rounded-2xl border border-[var(--color-border)] shadow-[0_14px_34px_rgba(14,34,61,0.1)]">
              <Image
                src={data.mainImage}
                alt={data.mainImageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: Eyebrow, Large Heading, Description & 3 Highlights */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-[2.5px] w-9 bg-[var(--color-primary)]" />
              <span className="text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-[var(--color-heading)]">
                {data.eyebrow}
              </span>
            </div>

            <h2 className="text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold leading-[1.15] tracking-tight text-[var(--color-heading)]">
              <span className="block">{data.titleLine1}</span>
              <span className="block">
                {firstDarkWord && <span>{firstDarkWord} </span>}
                <span className="text-[var(--color-primary)]">{cyanPart}</span>
              </span>
            </h2>

            <p className="text-base sm:text-[18px] text-[var(--color-text)] leading-[1.7]">
              {data.description}
            </p>

            <div className="grid grid-cols-3 pt-4 divide-x divide-[var(--color-border)]">
              {data.highlights.map((item, idx) => (
                <div
                  key={`${item.label}-${idx}`}
                  className="flex flex-col items-center text-center gap-2.5 px-2 sm:px-4"
                >
                  {renderHighlightIcon(item.icon)}
                  <span className="max-w-[104px] text-base sm:text-[18px] font-bold text-[var(--color-heading)] leading-snug">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
