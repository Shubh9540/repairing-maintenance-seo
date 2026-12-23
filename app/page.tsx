import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import type { RepairingMaintenanceTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { Services } from '@/components/sections/Services';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Testimonials } from '@/components/sections/Testimonials';
import { Gallery } from '@/components/sections/Gallery';
import { Pricing } from '@/components/sections/Pricing';
import { Faq } from '@/components/sections/Faq';
import { Locations } from '@/components/sections/Locations';

export default function Home() {
  const data = rawData as RepairingMaintenanceTemplateData;
  const sections = data.categories['repairing-maintenance'].sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants['repairing-maintenanceHero2']} />,
    AboutUs: (
      <AboutUs
        data={sections.AboutUs.variants['repairing-maintenanceAboutUs2']}
      />
    ),
    Services: (
      <Services
        data={sections.Services.variants['repairing-maintenanceServices2']}
      />
    ),
    WhyChooseUs: (
      <WhyChooseUs
        data={
          sections.WhyChooseUs.variants['repairing-maintenanceWhyChooseUs2']
        }
      />
    ),
    Testimonials: (
      <Testimonials
        data={
          sections.Testimonials.variants['repairing-maintenanceTestimonials2']
        }
      />
    ),
    Gallery: (
      <Gallery
        data={sections.Gallery.variants['repairing-maintenanceGallery2']}
      />
    ),
    Pricing: (
      <Pricing
        data={sections.Pricing.variants['repairing-maintenancePricing2']}
      />
    ),
    Faq: <Faq data={sections.Faq.variants['repairing-maintenanceFaq2']} />,
    Locations: (
      <Locations
        data={sections.Locations.variants['repairing-maintenanceLocations2']}
      />
    ),
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
