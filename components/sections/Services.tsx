import Image from 'next/image';
import {
  LuCamera,
  LuGamepad2,
  LuHeadphones,
  LuLaptop,
  LuMonitor,
  LuSmartphone,
  LuTablet,
  LuWatch,
} from 'react-icons/lu';
import type { ServiceItem, ServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: ServicesData;
}

function renderServiceIcon(icon: ServiceItem['icon']) {
  const cls = 'h-6 w-6 text-[var(--color-primary)] stroke-[1.9]';
  switch (icon) {
    case 'mobile':
      return <LuSmartphone className={cls} />;
    case 'laptop':
      return <LuLaptop className={cls} />;
    case 'tablet':
      return <LuTablet className={cls} />;
    case 'computer':
      return <LuMonitor className={cls} />;
    case 'accessory':
      return <LuHeadphones className={cls} />;
    case 'console':
      return <LuGamepad2 className={cls} />;
    case 'smartwatch':
      return <LuWatch className={cls} />;
    case 'camera':
      return <LuCamera className={cls} />;
  }
}

export function Services({ data }: ServicesProps) {
  return (
    <section
      id="services"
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

          <p className="max-w-2xl mx-auto text-base sm:text-[18px] text-[var(--color-text-muted)] leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* 4x2 Device Repair Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {data.items.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="group flex items-center gap-3.5 rounded-xl border border-[var(--color-border)] bg-white p-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:shadow-md"
            >
              <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-lg bg-[#f4f8fb]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary-soft)]">
                  {renderServiceIcon(item.icon)}
                </div>
                <h3 className="text-[16px] font-bold text-[var(--color-heading)] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[var(--color-text-muted)] leading-snug">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
