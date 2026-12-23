'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import {
  FaCheckCircle,
  FaChevronDown,
  FaCommentAlt,
  FaPaperPlane,
  FaPhoneAlt,
  FaUser,
} from 'react-icons/fa';
import {
  LuLaptop,
  LuMonitor,
  LuSmartphone,
  LuTablet,
  LuWrench,
} from 'react-icons/lu';
import type { HeroData, HeroQuickCategory } from '@/types/templates.types';

interface HeroProps {
  data: HeroData;
}

function renderCategoryIcon(icon: HeroQuickCategory['icon']) {
  const cls = 'h-10 w-10 text-[var(--color-heading)] stroke-[1.4] transition-colors group-hover:text-[var(--color-primary)]';
  switch (icon) {
    case 'mobile':
      return <LuSmartphone className={cls} />;
    case 'laptop':
      return <LuLaptop className={cls} />;
    case 'tablet':
      return <LuTablet className={cls} />;
    case 'computer':
      return <LuMonitor className={cls} />;
  }
}

export function Hero({ data }: HeroProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [deviceType, setDeviceType] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setName('');
    setPhone('');
    setDeviceType('');
    setMessage('');
  };

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden hero-surface"
    >
      <Image
        src={data.backgroundImage}
        alt={data.backgroundImageAlt}
        fill
        priority
        unoptimized
        className="object-cover object-center lg:object-right"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#f4f9fd] via-[#f4f9fd]/85 via-40% to-transparent to-65%"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left Column: Eyebrow, Bold 2-Line Headline, Subtitle, 4 Quick Category Items */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-3">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[var(--color-text-muted)]">
                {data.eyebrow}
              </p>
              <span className="h-[2px] w-10 bg-[var(--color-primary)]" />
            </div>

            <h1 className="font-extrabold tracking-tight leading-[1.12] text-[var(--color-heading)]">
              <span className="block text-[36px] sm:text-[46px] lg:text-[52px]">
                {data.headlineTop}
              </span>
              <span className="block text-[36px] sm:text-[46px] lg:text-[52px] text-[var(--color-primary)]">
                {data.headlineAccent}
              </span>
            </h1>

            <p className="text-base sm:text-[18px] text-[var(--color-text)] max-w-lg leading-relaxed">
              {data.subtitle}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 pt-3 max-w-lg sm:divide-x sm:divide-[var(--color-border)]">
              {data.quickCategories.map((cat, idx) => (
                <a
                  key={`${cat.label}-${idx}`}
                  href="#services"
                  className="group flex flex-col items-center justify-start text-center px-2.5 py-1 transition-transform hover:-translate-y-0.5"
                >
                  <div className="mb-2.5">
                    {renderCategoryIcon(cat.icon)}
                  </div>
                  <span className="max-w-[92px] text-[15px] sm:text-base font-bold text-[var(--color-heading)] leading-tight group-hover:text-[var(--color-primary)] transition-colors">
                    {cat.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Compact White Enquiry Form Card */}
          <div className="lg:col-span-5">
            <div
              id="contact"
              className="relative w-full max-w-[340px] mx-auto lg:ml-auto lg:mr-0 rounded-2xl border border-[var(--color-border)] bg-white px-5 py-5 shadow-[0_18px_45px_rgba(14,34,61,0.14)]"
            >
              <div className="mb-4">
                <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-heading)] leading-tight">
                  {data.form.title}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[var(--color-text-muted)]">
                  {data.form.subtitle}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                <div className="relative">
                  <FaUser className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-text-muted)]" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={data.form.namePlaceholder}
                    aria-label={data.form.namePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[#f9fcfe] pl-10 pr-3.5 py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <FaPhoneAlt className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-text-muted)]" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={data.form.phonePlaceholder}
                    aria-label={data.form.phonePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[#f9fcfe] pl-10 pr-3.5 py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <LuWrench className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-text-muted)]" />
                  <select
                    value={deviceType}
                    onChange={(e) => setDeviceType(e.target.value)}
                    aria-label={data.form.deviceTypePlaceholder}
                    className="w-full appearance-none rounded-lg border border-[var(--color-border)] bg-[#f9fcfe] pl-10 pr-9 py-2.5 text-sm text-[var(--color-heading)] focus:border-[var(--color-primary)] focus:bg-white focus:outline-none"
                  >
                    <option value="">{data.form.deviceTypePlaceholder}</option>
                    {data.form.deviceTypes.map((opt, idx) => (
                      <option key={`${opt}-${idx}`} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <FaChevronDown className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--color-text-muted)]" />
                </div>

                <div className="relative">
                  <FaCommentAlt className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[var(--color-text-muted)]" />
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={data.form.messagePlaceholder}
                    aria-label={data.form.messagePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-[#f9fcfe] pl-10 pr-3.5 py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:bg-white focus:outline-none resize-none"
                  />
                </div>

                {status === 'error' && (
                  <p className="text-xs font-medium text-red-600">
                    {data.form.errorMessage}
                  </p>
                )}

                {status === 'success' && (
                  <p className="flex items-start gap-2 rounded-lg bg-emerald-50 p-2.5 text-xs font-medium text-emerald-700">
                    <FaCheckCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{data.form.successMessage}</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="gradient-cta w-full inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.01]"
                >
                  <FaPaperPlane className="h-3.5 w-3.5" />
                  <span>{data.form.submitLabel}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
