export interface Workshop {
  id: string;
  title: string;
  category: string;
  duration: string;
  price: string;
  location: string;
  image: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
}

export const workshops: Workshop[] = [
  {
    id: 'blending-workshop',
    title: 'Introduction to Essential Oil Blending',
    category: 'Hands-On Workshop',
    duration: 'Approx. 3 hours',
    price: 'R 60 per roller · 4 for R 220',
    location: 'Pretoria (Bloom Botanics, Kolonnade & local venues)',
    image: '/assets/images/workshop-blending.jpg',
    summary:
      'Discover pure, natural essential oils and craft your own 10ml wellness roller blends to support everyday family life.',
    highlights: [
      'Choose from hormonal balance, gut comfort, soothing relief, or respiratory blends',
      'Learn safe dilution basics and how pure oils work together',
      'Take home your handcrafted 10ml roller bottle(s)',
      'Browse pure Oilgrow essential oils and blends on the day',
    ],
    ctaLabel: 'Book Blending Workshop',
  },
  {
    id: 'perfume-workshop',
    title: 'Make Your Own Perfume Roller',
    category: 'Signature Experience',
    duration: 'Approx. 2.5 hours',
    price: 'R 180 per person',
    location: 'Pretoria (Bloom Botanics, Kolonnade & private venues)',
    image: '/assets/images/essential-oils.jpg',
    summary:
      'Explore top, middle, and base botanical notes to compose a signature 10ml natural perfume roller, with a bonus pencil perfume.',
    highlights: [
      'Guided scent profiling across citrus, floral, spice, and resinous base notes',
      'Craft and label your bespoke 10ml natural perfume roller',
      'Bonus mini pencil perfume included to carry in your handbag',
      'Learn the gentle therapeutic qualities behind every oil you choose',
    ],
    ctaLabel: 'Book Perfume Workshop',
  },
  {
    id: 'anointing-workshop',
    title: 'Anointing Oil Blending Workshop',
    category: 'Faith & Stillness',
    duration: 'Approx. 2 hours',
    price: 'R 150 per person',
    location: 'Pretoria (Bloom Botanics, Kolonnade & church or home groups)',
    image: '/assets/images/hero-apothecary.jpg',
    summary:
      'A peaceful, reflective hands-on session where you learn the meaning behind timeless botanicals and blend your own 10ml anointing oil roller.',
    highlights: [
      'Using pure, CoA-backed essential oils sourced from Oilgrow',
      'Explore classic biblical oils like Frankincense, Myrrh, Sandalwood & Rose',
      'Blend your personal 10ml anointing oil roller in olive & grapeseed carrier oils',
      'Inspired by Psalm 46:10: “Be still, and know that I am God”',
    ],
    ctaLabel: 'Book Anointing Workshop',
  },
];
