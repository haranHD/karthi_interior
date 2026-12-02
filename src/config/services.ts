export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  enquiryValue: string;
  image: string;
  alt: string;
}

export const servicesList: ServiceItem[] = [
  {
    id: 'main-wood-work',
    number: '01',
    title: 'Main Wood Work',
    description:
      'Custom solid wood solutions, traditional craftsmanship and premium wooden finishes.',
    enquiryValue: 'Main Wood Work',
    image: '/images/service-main-wood.jpg',
    alt: 'Custom solid wood ceiling beams, console and warm architectural woodwork by Karthi Interior',
  },
  {
    id: 'plywood-work',
    number: '02',
    title: 'Plywood Work',
    description:
      'Functional and elegant customised plywood interior solutions.',
    enquiryValue: 'Plywood Work',
    image: '/images/service-plywood.jpg',
    alt: 'Customised floor-to-ceiling plywood wardrobe and oak veneer cabinetry',
  },
  {
    id: 'aluminium-work',
    number: '03',
    title: 'Aluminium Work',
    description:
      'Modern aluminium doors, windows and interior solutions.',
    enquiryValue: 'Aluminium Work',
    image: '/images/service-aluminium.jpg',
    alt: 'Slim-profile espresso aluminium sliding glass doors and architectural windows',
  },
  {
    id: 'upvc-solutions',
    number: '04',
    title: 'UPVC Solutions',
    description:
      'Practical and stylish UPVC doors and windows.',
    enquiryValue: 'UPVC Work',
    image: '/images/service-upvc.jpg',
    alt: 'Contemporary warm ivory UPVC casement and sliding windows in a sunlit bedroom',
  },
  {
    id: 'modular-kitchen',
    number: '05',
    title: 'Modular Kitchen',
    description:
      'Beautiful, functional kitchen spaces designed for everyday living.',
    enquiryValue: 'Modular Kitchen',
    image: '/images/service-kitchen.jpg',
    alt: 'Contemporary walnut and ivory modular kitchen with marble island and warm lighting',
  },
  {
    id: 'main-door-wood-carving',
    number: '06',
    title: 'Main Door & Wood Carving',
    description:
      'Intricate wooden entrance doors and decorative carving craftsmanship.',
    enquiryValue: 'Main Door & Wood Carving',
    image: '/images/service-door-carving.jpg',
    alt: 'Traditional solid teak main entrance door with intricate hand-carved wooden detailing',
  },
];

export const enquiryServiceOptions = [
  'Main Wood Work',
  'Plywood Work',
  'Aluminium Work',
  'UPVC Work',
  'Modular Kitchen',
  'Main Door & Wood Carving',
  'Complete Interior Work',
  'Other Requirements',
] as const;
