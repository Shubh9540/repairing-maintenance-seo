import type {
  WhyChooseUsData,
  WhyChooseUsFeature,
} from '@/types/templates.types';

interface WhyChooseUsProps {
  data: WhyChooseUsData;
}

function renderFeatureIcon(icon: WhyChooseUsFeature['icon']) {
  switch (icon) {
    case 'technicians':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          fill="none"
          className="h-11 w-11"
        >
          <circle
            cx="24"
            cy="20"
            r="11.5"
            stroke="#067a99"
            strokeWidth="2.5"
          />
          <path
            d="m24 14 1.9 3.8 4.2.6-3 3 .7 4.2-3.8-2-3.8 2 .7-4.2-3-3 4.2-.6L24 14Z"
            stroke="#067a99"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="m18 29.5-2.5 10.5 5.5-3.2 3 3.2V31.5M30 29.5l2.5 10.5-5.5-3.2-3 3.2V31.5"
            stroke="#067a99"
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
          className="h-11 w-11"
        >
          <path
            d="M21.4 7.5h5.2l1 3.9a12.5 12.5 0 0 1 3.1 1.3l3.4-2.1 3.6 3.6-2.1 3.4c.6 1 1 2 1.3 3.1l3.9 1v5.2l-3.9 1a12.5 12.5 0 0 1-1.3 3.1l2.1 3.4-3.6 3.6-3.4-2.1c-1 .6-2 1-3.1 1.3l-1 3.9h-5.2l-1-3.9a12.5 12.5 0 0 1-3.1-1.3l-3.4 2.1-3.6-3.6 2.1-3.4a12.5 12.5 0 0 1-1.3-3.1l-3.9-1v-5.2l3.9-1a12.5 12.5 0 0 1 1.3-3.1l-2.1-3.4 3.6-3.6 3.4 2.1c1-.6 2-1 3.1-1.3l1-3.9Z"
            stroke="#067a99"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="m19.5 24.5 3.2 3.2 6.2-6.2"
            stroke="#067a99"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'quick':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          fill="none"
          className="h-11 w-11"
        >
          <path
            d="M23 10h6M26 10v3.5"
            stroke="#067a99"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle
            cx="26"
            cy="26"
            r="12.5"
            stroke="#067a99"
            strokeWidth="2.5"
          />
          <path
            d="M26 19.5V26l4 2.5"
            stroke="#067a99"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 20h6M5 25.5h7.5M8 31h5.5"
            stroke="#067a99"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'warranty':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          fill="none"
          className="h-11 w-11"
        >
          <path
            d="M24 8.5 11.5 13.5v10.2c0 8.2 5.3 14.3 12.5 16.8 7.2-2.5 12.5-8.6 12.5-16.8V13.5L24 8.5Z"
            stroke="#067a99"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="m18.8 24.5 3.6 3.6 7-7"
            stroke="#067a99"
            strokeWidth="2.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section
      id="why-choose-us"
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

          <h2 className="text-[32px] sm:text-[40px] lg:text-[46px] lg:whitespace-nowrap font-extrabold leading-[1.15] tracking-tight text-[var(--color-heading)]">
            <span>{data.titleDark} </span>
            <span className="text-[var(--color-primary)]">
              {data.titleAccent}
            </span>
          </h2>

          <p className="max-w-2xl mx-auto text-base sm:text-[18px] text-[var(--color-text-muted)] leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.features.map((feature, idx) => (
            <div
              key={`${feature.title}-${idx}`}
              className="rounded-2xl border border-[var(--color-border)] bg-white p-7 sm:p-8 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:shadow-md"
            >
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-[var(--color-primary-soft)]">
                {renderFeatureIcon(feature.icon)}
              </div>
              <h3 className="text-xl sm:text-[22px] font-bold text-[var(--color-heading)] mb-2">
                {feature.title}
              </h3>
              <p className="text-[15px] sm:text-base text-[var(--color-text)] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
