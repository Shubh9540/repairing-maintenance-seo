import { FaMapMarkerAlt } from 'react-icons/fa';
import type { LocationsData } from '@/types/templates.types';

interface LocationsProps {
  data: LocationsData;
}

export function Locations({ data }: LocationsProps) {
  return (
    <section
      id="locations"
      className="w-full overflow-hidden bg-[var(--color-bg-soft)] py-8 lg:py-14"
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
        </div>

        {/* 4-Column City List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-3">
          {data.cities.map((city, idx) => (
            <a
              key={`${city.name}-${idx}`}
              href={city.href}
              className="group flex items-center gap-2.5 py-1 text-sm sm:text-[15px] text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
            >
              <FaMapMarkerAlt className="h-5 w-5 shrink-0 text-[var(--color-primary)]" />
              <span className="truncate">
                {data.prefix}{' '}
                <strong className="font-bold text-[var(--color-heading)] group-hover:text-[var(--color-primary)]">
                  {city.name}
                </strong>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
