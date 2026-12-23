import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import rawData from '@/data/templates.json';
import type { RepairingMaintenanceTemplateData } from '@/types/templates.types';
import './globals.css';

export const metadata: Metadata = {
  title: 'Reliable Repair for All Your Devices — Device Repair & Maintenance',
  description:
    'Expert diagnostics, genuine spare parts, and fast turnaround for mobile phones, laptops, tablets, desktops, smartwatches, gaming consoles, and cameras.',
  keywords: [
    'Device Repair',
    'Mobile Repair',
    'Laptop Repair',
    'Tablet Repair',
    'Computer Repair',
    'Spare Parts',
    'Electronics Maintenance',
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Reliable Repair for All Your Devices — Device Repair & Maintenance',
    description:
      'Expert diagnostics, genuine parts, and fast service to get your devices back in perfect shape.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Reliable Repair for All Your Devices — Device Repair & Maintenance',
    description:
      'Expert diagnostics, genuine parts, and fast service to get your devices back in perfect shape.',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
};

function buildGoogleFontsUrl(bodyFont: string, displayFont: string): string {
  const body = encodeURIComponent(bodyFont);
  const display = encodeURIComponent(displayFont);
  if (bodyFont === displayFont) {
    return `https://fonts.googleapis.com/css2?family=${body}:wght@400;500;600;700;800&display=swap`;
  }
  return `https://fonts.googleapis.com/css2?family=${display}:wght@500;600;700;800&family=${body}:wght@400;500;600;700&display=swap`;
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const data = rawData as RepairingMaintenanceTemplateData;
  const bodyFont = data.common.theme.fontFamily;
  const displayFont = data.common.theme.displayFontFamily;
  const googleFontsHref = buildGoogleFontsUrl(bodyFont, displayFont);

  const fontStyle = {
    '--font-site': `'${bodyFont}', system-ui, sans-serif`,
    '--font-display-site': `'${displayFont}', system-ui, sans-serif`,
    fontFamily: `'${bodyFont}', system-ui, sans-serif`,
  } as CSSProperties;

  return (
    <html lang="en" className="scroll-smooth overflow-x-clip w-full relative">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={googleFontsHref} />
      </head>
      <body style={fontStyle} className="antialiased overflow-x-clip w-full relative">
        {children}
      </body>
    </html>
  );
}
