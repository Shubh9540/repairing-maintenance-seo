export interface HeroQuickCategory {
  icon: 'mobile' | 'laptop' | 'tablet' | 'computer';
  label: string;
}

export interface HeroFormConfig {
  title: string;
  subtitle: string;
  namePlaceholder: string;
  phonePlaceholder: string;
  deviceTypePlaceholder: string;
  deviceTypes: string[];
  messagePlaceholder: string;
  submitLabel: string;
  successMessage: string;
  errorMessage: string;
}

export interface HeroData {
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  subtitle: string;
  backgroundImage: string;
  backgroundImageAlt: string;
  quickCategories: HeroQuickCategory[];
  form: HeroFormConfig;
}

export interface AboutUsHighlight {
  icon: 'technicians' | 'parts' | 'turnaround';
  label: string;
}

export interface AboutUsData {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  description: string;
  mainImage: string;
  mainImageAlt: string;
  highlights: AboutUsHighlight[];
}

export interface ServiceItem {
  icon:
  | 'mobile'
  | 'laptop'
  | 'tablet'
  | 'computer'
  | 'accessory'
  | 'console'
  | 'smartwatch'
  | 'camera';
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface ServicesData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  items: ServiceItem[];
}

export interface WhyChooseUsFeature {
  icon: 'technicians' | 'parts' | 'quick' | 'warranty';
  title: string;
  description: string;
}

export interface WhyChooseUsData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  features: WhyChooseUsFeature[];
}

export interface TestimonialItem {
  quote: string;
  rating: number;
  name: string;
  city: string;
  avatar: string;
  avatarAlt: string;
}

export interface TestimonialsData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  items: TestimonialItem[];
}

export interface GalleryItem {
  image: string;
  alt: string;
  caption: string;
}

export interface GalleryData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  items: GalleryItem[];
}

export interface PricingRow {
  sno: string;
  icon:
  | 'battery'
  | 'screen'
  | 'charging'
  | 'camera'
  | 'speaker'
  | 'mic'
  | 'water'
  | 'motherboard';
  part: string;
  devices: string;
  price: string;
}

export interface PricingData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  columns: {
    sno: string;
    part: string;
    devices: string;
    price: string;
  };
  items: PricingRow[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  subtitle: string;
  sideCard: {
    titleLine1: string;
    titleAccent: string;
    description: string;
  };
  items: FaqItem[];
}

export interface LocationCityItem {
  name: string;
  href: string;
}

export interface LocationsData {
  eyebrow: string;
  titleDark: string;
  titleAccent: string;
  prefix: string;
  cities: LocationCityItem[];
}

export interface PageComponentRef {
  key: string;
  component: string;
}

export interface RepairingMaintenanceSections {
  Hero: {
    variants: {
      'repairing-maintenanceHero2': HeroData;
    };
  };
  AboutUs: {
    variants: {
      'repairing-maintenanceAboutUs2': AboutUsData;
    };
  };
  Services: {
    variants: {
      'repairing-maintenanceServices2': ServicesData;
    };
  };
  WhyChooseUs: {
    variants: {
      'repairing-maintenanceWhyChooseUs2': WhyChooseUsData;
    };
  };
  Testimonials: {
    variants: {
      'repairing-maintenanceTestimonials2': TestimonialsData;
    };
  };
  Gallery: {
    variants: {
      'repairing-maintenanceGallery2': GalleryData;
    };
  };
  Pricing: {
    variants: {
      'repairing-maintenancePricing2': PricingData;
    };
  };
  Faq: {
    variants: {
      'repairing-maintenanceFaq2': FaqData;
    };
  };
  Locations: {
    variants: {
      'repairing-maintenanceLocations2': LocationsData;
    };
  };
}

export interface RepairingMaintenanceTemplateData {
  common: {
    theme: {
      fontFamily: string;
      displayFontFamily: string;
    };
  };
  categories: {
    'repairing-maintenance': {
      sections: RepairingMaintenanceSections;
    };
  };
  pages: {
    home: {
      components: PageComponentRef[];
    };
  };
}
