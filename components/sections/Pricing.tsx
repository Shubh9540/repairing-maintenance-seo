import {
  LuBatteryCharging,
  LuCamera,
  LuCpu,
  LuDroplets,
  LuHash,
  LuMic,
  LuPlugZap,
  LuSettings,
  LuSmartphone,
  LuTag,
  LuVolume2,
} from 'react-icons/lu';
import type { PricingData, PricingRow } from '@/types/templates.types';

interface PricingProps {
  data: PricingData;
}

function renderPartIcon(icon: PricingRow['icon']) {
  const cls = 'h-5 w-5 text-[var(--color-text-muted)] shrink-0';
  switch (icon) {
    case 'battery':
      return <LuBatteryCharging className={cls} />;
    case 'screen':
      return <LuSmartphone className={cls} />;
    case 'charging':
      return <LuPlugZap className={cls} />;
    case 'camera':
      return <LuCamera className={cls} />;
    case 'speaker':
      return <LuVolume2 className={cls} />;
    case 'mic':
      return <LuMic className={cls} />;
    case 'water':
      return <LuDroplets className={cls} />;
    case 'motherboard':
      return <LuCpu className={cls} />;
  }
}

export function Pricing({ data }: PricingProps) {
  return (
    <section
      id="pricing"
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

        {/* Spare Parts & Charges Table */}
        <div className="rounded-2xl border border-[var(--color-border)] bg-white shadow-[0_10px_30px_rgba(14,34,61,0.06)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[var(--color-primary-dark)] text-white text-sm sm:text-base font-semibold">
                  <th className="py-3.5 px-4 sm:px-6 w-20">
                    <span className="inline-flex items-center gap-1.5">
                      <LuHash className="h-4 w-4 text-[var(--color-accent)]" />
                      {data.columns.sno}
                    </span>
                  </th>
                  <th className="py-3.5 px-4 sm:px-6">
                    <span className="inline-flex items-center gap-1.5">
                      <LuSettings className="h-4 w-4 text-[var(--color-accent)]" />
                      {data.columns.part}
                    </span>
                  </th>
                  <th className="py-3.5 px-4 sm:px-6">
                    <span className="inline-flex items-center gap-1.5">
                      <LuSmartphone className="h-4 w-4 text-[var(--color-accent)]" />
                      {data.columns.devices}
                    </span>
                  </th>
                  <th className="py-3.5 px-4 sm:px-6 text-right">
                    <span className="inline-flex items-center justify-end gap-1.5">
                      <LuTag className="h-4 w-4 text-[var(--color-accent)]" />
                      {data.columns.price}
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)] text-[15px] sm:text-[17px]">
                {data.items.map((row) => (
                  <tr
                    key={row.sno}
                    className="even:bg-[#f8fbfd] hover:bg-[var(--color-primary-soft)]/35 transition-colors"
                  >
                    <td className="py-3.5 px-4 sm:px-6 font-medium text-[var(--color-text-muted)]">
                      {row.sno}
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 font-semibold text-[var(--color-heading)]">
                      <span className="inline-flex items-center gap-2.5">
                        {renderPartIcon(row.icon)}
                        <span>{row.part}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-[var(--color-text)]">
                      {row.devices}
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-right">
                      <span className="inline-flex items-baseline justify-center gap-1 rounded-full bg-[#dff6fc] px-5 py-1.5 min-w-[164px] text-[15px] sm:text-[17px] text-[var(--color-heading)]">
                        <strong className="font-extrabold">
                          {row.price.replace(/\s+Onwards$/i, '')}
                        </strong>
                        {/\s+Onwards$/i.test(row.price) && (
                          <span className="text-xs sm:text-sm font-medium">
                            Onwards
                          </span>
                        )}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

