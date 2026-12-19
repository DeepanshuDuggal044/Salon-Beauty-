export interface ServiceItem {
  id: string;
  name: string;
  category: 'Hair' | 'Makeup' | 'Skin & Brows' | 'Nails';
  duration: string;
  samplePrice: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export interface PackageItem {
  id: string;
  name: string;
  subtitle: string;
  samplePrice: string;
  duration: string;
  featured?: boolean;
  includes: string[];
  description: string;
}

export interface StaffProfile {
  id: string;
  name: string;
  role: string;
  specialisation: string;
  intro: string;
  initials: string;
  portraitTone: string;
  examplePhotoUrl?: string;
  objectPosition?: string;
  customPhotoUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  objectPosition?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientLabel: string;
  serviceLabel: string;
}

export interface ContactInfo {
  addressLine1: string;
  addressLine2: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappMessage: string;
  email: string;
  hoursWeekday: string;
  hoursWeekend: string;
  mapsQueryUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  pinterestUrl: string;
}

export interface StudioConfig {
  brandName: string;
  heroHeading: string;
  heroSubheading: string;
  heroImage: string;
  aboutHeading: string;
  aboutDescription: string;
  aboutSecondaryNote: string;
  aboutImage: string;
  services: ServiceItem[];
  packages: PackageItem[];
  staff: StaffProfile[];
  gallery: GalleryItem[];
  testimonials: TestimonialItem[];
  contact: ContactInfo;
}

export const INITIAL_STUDIO_CONFIG: StudioConfig = {
  brandName: 'LUMIÈRE BEAUTY STUDIO',
  heroHeading: 'BEAUTY BEGINS WITH YOU.',
  heroSubheading:
    'Discover your beauty with professional care, premium treatments and a relaxing salon experience.',
  heroImage: '/src/assets/images/hero_lumiere_salon_1797673302087.jpg',
  aboutHeading: 'YOUR BEAUTY, OUR PASSION',
  aboutDescription:
    'Welcome to Lumière Beauty Studio, where beauty meets elegance. We offer professional beauty services in a comfortable and welcoming environment, helping every client enjoy a personalised salon experience.',
  aboutSecondaryNote:
    'From bespoke hair artistry and luminous bridal looks to restorative botanical facials, every visit begins with an unhurried consultation tailored to your features, texture, and personal rhythm.',
  aboutImage: '/src/assets/images/about_lumiere_suite_1797673305132.jpg',
  services: [
    {
      id: 'haircut-styling',
      name: 'Haircut & Hair Styling',
      category: 'Hair',
      duration: '60 min',
      samplePrice: '$85',
      description:
        'Precision shaping, signature blowout, and effortless waves designed to frame your features and move naturally.',
      image: '/src/assets/images/service_hair_luxury_1797673305157.jpg',
      imageAlt: 'Client with soft layered haircut and glossy champagne waves at Lumière Beauty Studio',
      objectPosition: 'left center',
    },
    {
      id: 'hair-coloring',
      name: 'Hair Coloring',
      category: 'Hair',
      duration: '150 min',
      samplePrice: '$185',
      description:
        'Dimensional balayage, luminous glossing, and rich root-to-tip tones formulated for lasting shine and softness.',
      image: '/src/assets/images/service_hair_luxury_1797673305157.jpg',
      imageAlt: 'Dimensional honey-champagne hair coloring and seamless balayage blend',
      objectPosition: 'right center',
    },
    {
      id: 'hair-spa',
      name: 'Hair Spa & Treatments',
      category: 'Hair',
      duration: '75 min',
      samplePrice: '$110',
      description:
        'Deep bond-repair rituals, scalp relaxation massage, and nourishing steam hydration to restore vitality.',
      image: '/src/assets/images/about_lumiere_suite_1797673305132.jpg',
      imageAlt: 'Private hair spa treatment suite with warm botanical apothecary formulas',
      objectPosition: 'left bottom',
    },
    {
      id: 'bridal-makeup',
      name: 'Bridal Makeup',
      category: 'Makeup',
      duration: '120 min',
      samplePrice: '$320',
      description:
        'Radiant, camera-ready bridal artistry crafted for long-lasting comfort from morning preparations to evening celebration.',
      image: '/src/assets/images/service_bridal_makeup_1797673304506.jpg',
      imageAlt: 'Luminous soft-glam bridal makeup with champagne shimmer and veil',
      objectPosition: 'center top',
    },
    {
      id: 'party-makeup',
      name: 'Party Makeup',
      category: 'Makeup',
      duration: '75 min',
      samplePrice: '$145',
      description:
        'Elevated soft-glam or refined editorial finishes tailored to your evening attire, lighting, and skin tone.',
      image: '/src/assets/images/service_bridal_makeup_1797673304506.jpg',
      imageAlt: 'Refined evening and event makeup with dewy luminous complexion',
      objectPosition: 'center 28%',
    },
    {
      id: 'facial-skincare',
      name: 'Facial & Skin Care',
      category: 'Skin & Brows',
      duration: '75 min',
      samplePrice: '$130',
      description:
        'Customised botanical cleansing, lymphatic sculpting, and barrier-renewing serums for a calm, healthy glow.',
      image: '/src/assets/images/service_facial_spa_1797673307647.jpg',
      imageAlt: 'Holistic facial treatment setup with rose quartz gua sha and botanical oil',
      objectPosition: 'center center',
    },
    {
      id: 'manicure-pedicure',
      name: 'Manicure & Pedicure',
      category: 'Nails',
      duration: '75 min',
      samplePrice: '$75',
      description:
        'Detailed cuticle care, gentle exfoliation, nourishing hand and foot massage, and mirror-finish polish.',
      image: '/src/assets/images/service_nail_manicure_1797673307028.jpg',
      imageAlt: 'Luxury manicure with sheer blush pearl polish on warm travertine stone',
      objectPosition: 'center center',
    },
    {
      id: 'nail-art',
      name: 'Nail Art',
      category: 'Nails',
      duration: '90 min',
      samplePrice: '$95',
      description:
        'Delicate French micro-tips, pearl chrome glazes, and fine champagne gold-leaf accents painted by hand.',
      image: '/src/assets/images/service_nail_manicure_1797673307028.jpg',
      imageAlt: 'Bespoke minimalist champagne gold-leaf nail art detail',
      objectPosition: 'center bottom',
    },
    {
      id: 'eyebrow-threading',
      name: 'Eyebrow & Threading',
      category: 'Skin & Brows',
      duration: '30 min',
      samplePrice: '$35',
      description:
        'Gentle precision threading and brow mapping to create balanced, natural arches with minimal redness.',
      image: '/src/assets/images/service_facial_spa_1797673307647.jpg',
      imageAlt: 'Calming brow and skincare preparation with warm cotton towels',
      objectPosition: 'right top',
    },
  ],
  packages: [
    {
      id: 'basic-package',
      name: 'BASIC BEAUTY PACKAGE',
      subtitle: 'Essential Refresh',
      samplePrice: '$175',
      duration: 'Approx. 2.5 hrs',
      includes: ['Haircut', 'Basic Facial', 'Hair Styling'],
      description:
        'An ideal weekday reset combining precision shaping, a gentle skin refresh, and an effortless signature blowout.',
    },
    {
      id: 'premium-package',
      name: 'PREMIUM BEAUTY PACKAGE',
      subtitle: 'Signature Indulgence',
      samplePrice: '$265',
      duration: 'Approx. 3.5 hrs',
      featured: true,
      includes: ['Hair Spa', 'Premium Facial', 'Hair Styling'],
      description:
        'Our most requested ritual pairing deep botanical hair restoration with a sculpting glow facial and luminous finish.',
    },
    {
      id: 'bridal-package',
      name: 'BRIDAL BEAUTY PACKAGE',
      subtitle: 'Complete Wedding Suite',
      samplePrice: '$490',
      duration: 'Approx. 4.5 hrs',
      includes: ['Bridal Makeup', 'Hairstyling', 'Beauty Consultation'],
      description:
        'Dedicated bridal preparation with an advance look consultation, bespoke hair artistry, and luminous all-day makeup.',
    },
  ],
  staff: [
    {
      id: 'staff-1',
      name: 'Aria Bennett (Example)',
      role: 'Sample Profile · Creative Hair Director',
      specialisation: 'Precision Haircuts, Dimensional Balayage & Blowouts',
      intro:
        'For example: 8+ years crafting effortless layered cuts, luminous honey-champagne color blends, and healthy gloss treatments tailored to each client.',
      initials: 'AB',
      portraitTone: '#F6EAE7',
      examplePhotoUrl: '/src/assets/images/service_hair_luxury_1797673305157.jpg',
      objectPosition: 'left top',
    },
    {
      id: 'staff-2',
      name: 'Sienna Kapoor (Example)',
      role: 'Sample Profile · Lead Bridal & Makeup Artist',
      specialisation: 'Bridal Makeup, Soft Glam & Event Hairstyles',
      intro:
        'For example: Specialises in breathable glass-skin bridal looks, champagne shimmer eyes, and calm, well-paced wedding-morning preparation.',
      initials: 'SK',
      portraitTone: '#F3ECE4',
      examplePhotoUrl: '/src/assets/images/service_bridal_makeup_1797673304506.jpg',
      objectPosition: 'center top',
    },
    {
      id: 'staff-3',
      name: 'Camille Laurent (Example)',
      role: 'Sample Profile · Holistic Skin & Brow Specialist',
      specialisation: 'Customised Facials, Gua Sha & Precision Threading',
      intro:
        'For example: Aesthetician focused on gentle barrier restoration, rose quartz facial sculpting, and balanced natural eyebrow shaping.',
      initials: 'CL',
      portraitTone: '#EFE8DF',
      examplePhotoUrl: '/src/assets/images/service_facial_spa_1797673307647.jpg',
      objectPosition: 'right top',
    },
    {
      id: 'staff-4',
      name: 'Meera Verma (Example)',
      role: 'Sample Profile · Senior Nail Artisan',
      specialisation: 'Luxury Manicure, Pedicure & Minimalist Nail Art',
      intro:
        'For example: Master nail technician known for hygienic cuticle care, sheer pearl finishes, and delicate champagne gold-leaf artistry.',
      initials: 'MV',
      portraitTone: '#F5E9E4',
      examplePhotoUrl: '/src/assets/images/service_nail_manicure_1797673307028.jpg',
      objectPosition: 'center center',
    },
  ],
  gallery: [
    {
      id: 'gal-interior',
      title: 'The Main Styling Atelier',
      category: 'Salon Interior',
      caption: 'Sunlit travertine stations, arched champagne brass mirrors, and serene seating.',
      image: '/src/assets/images/hero_lumiere_salon_1797673302087.jpg',
    },
    {
      id: 'gal-hair-styling',
      title: 'Signature Soft Waves',
      category: 'Hair Styling',
      caption: 'Effortless layered movement and luminous salon blowout finish.',
      image: '/src/assets/images/service_hair_luxury_1797673305157.jpg',
      objectPosition: 'left center',
    },
    {
      id: 'gal-hair-coloring',
      title: 'Honey-Champagne Balayage',
      category: 'Hair Coloring',
      caption: 'Seamless hand-painted highlights paired with a protective gloss ritual.',
      image: '/src/assets/images/service_hair_luxury_1797673305157.jpg',
      objectPosition: 'right center',
    },
    {
      id: 'gal-bridal-makeup',
      title: 'Luminous Bridal Artistry',
      category: 'Bridal Makeup',
      caption: 'Dewy skin preparation, champagne shimmer, and timeless bridal poise.',
      image: '/src/assets/images/service_bridal_makeup_1797673304506.jpg',
    },
    {
      id: 'gal-nail-art',
      title: 'Pearl & Gold-Leaf Manicure',
      category: 'Nail Art',
      caption: 'Sheer blush gel polish accented with delicate hand-placed gold leaf.',
      image: '/src/assets/images/service_nail_manicure_1797673307028.jpg',
    },
    {
      id: 'gal-beauty-treatments',
      title: 'Botanical Facial & Spa Suite',
      category: 'Beauty Treatments',
      caption: 'Rose quartz sculpting and warm botanical oils in our private treatment suite.',
      image: '/src/assets/images/service_facial_spa_1797673307647.jpg',
    },
  ],
  testimonials: [
    {
      id: 'test-1',
      quote:
        'Sample review placeholder: "Describe how a client experienced your calm studio atmosphere, attentive consultation, and natural hair or skin results."',
      clientLabel: 'Editable Client Name Placeholder 01',
      serviceLabel: 'Hair Coloring & Styling · Demo Content',
    },
    {
      id: 'test-2',
      quote:
        'Sample review placeholder: "Highlight a client’s bridal morning preparation, long-lasting makeup comfort, and personalised care from your team."',
      clientLabel: 'Editable Client Name Placeholder 02',
      serviceLabel: 'Bridal Beauty Package · Demo Content',
    },
    {
      id: 'test-3',
      quote:
        'Sample review placeholder: "Share feedback on hygiene standards, relaxing facial rituals, or meticulous nail artistry once real client reviews are collected."',
      clientLabel: 'Editable Client Name Placeholder 03',
      serviceLabel: 'Facial & Nail Care · Demo Content',
    },
  ],
  contact: {
    addressLine1: '124 Lumière Promenade, Suite 2B (Sample Address)',
    addressLine2: 'District Central · Replace with Salon Location',
    phoneDisplay: '+1 (555) 014-8920 (Demo)',
    phoneHref: 'tel:+15550148920',
    whatsappNumber: '15550148920',
    whatsappMessage:
      'Hello Lumière Beauty Studio, I would like to enquire about booking a beauty appointment.',
    email: 'hello@lumiere-studio-demo.example',
    hoursWeekday: 'Tue – Fri: 9:30 AM – 7:30 PM',
    hoursWeekend: 'Sat – Sun: 9:00 AM – 6:00 PM · Mon: Closed',
    mapsQueryUrl: 'https://maps.google.com/?q=Beauty+Salon+Demo+Location',
    instagramUrl: 'https://instagram.com',
    facebookUrl: 'https://facebook.com',
    pinterestUrl: 'https://pinterest.com',
  },
};
