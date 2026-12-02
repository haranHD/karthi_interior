export type ProjectCategory =
  | 'All'
  | 'Living Spaces'
  | 'Modular Kitchens'
  | 'Woodwork'
  | 'Doors & Windows';

export interface ProjectConcept {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  conceptNote: string;
  materialFocus: string;
  image: string;
  alt: string;
  aspect: 'tall' | 'wide' | 'square';
  serviceValue: string;
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'Living Spaces',
  'Modular Kitchens',
  'Woodwork',
  'Doors & Windows',
];

export const projectConcepts: ProjectConcept[] = [
  {
    id: 'modern-living-room',
    title: 'Modern Living Room Concept',
    category: 'Living Spaces',
    conceptNote: 'Representative Design Concept — Fluted Wall Panelling & Warm Lighting',
    materialFocus: 'Walnut Veneer · Warm Cove Lighting · Linen Upholstery',
    image: '/images/hero-living.jpg',
    alt: 'Modern living room design inspiration featuring fluted wooden wall panelling and beige furniture',
    aspect: 'tall',
    serviceValue: 'Complete Interior Work',
  },
  {
    id: 'contemporary-modular-kitchen',
    title: 'Contemporary Modular Kitchen Concept',
    category: 'Modular Kitchens',
    conceptNote: 'Representative Design Concept — Ergonomic Island & Concealed Storage',
    materialFocus: 'Walnut & Matte Ivory Laminate · Brass Hardware',
    image: '/images/service-kitchen.jpg',
    alt: 'Contemporary modular kitchen design inspiration with walnut cabinetry and marble island',
    aspect: 'square',
    serviceValue: 'Modular Kitchen',
  },
  {
    id: 'custom-wooden-wardrobe',
    title: 'Custom Wooden Wardrobe Concept',
    category: 'Woodwork',
    conceptNote: 'Representative Design Concept — Floor-to-Ceiling Plywood Cabinetry',
    materialFocus: 'Natural Oak Veneer · Espresso Accents · Soft-Close Joinery',
    image: '/images/service-plywood.jpg',
    alt: 'Custom wooden wardrobe design inspiration with integrated warm shelf lighting',
    aspect: 'tall',
    serviceValue: 'Plywood Work',
  },
  {
    id: 'traditional-carved-door',
    title: 'Traditional Carved Entrance Door Concept',
    category: 'Doors & Windows',
    conceptNote: 'Representative Design Concept — Handcrafted Solid Teak Entryway',
    materialFocus: 'Seasoned Solid Teak · Intricate Relief Carving · Brass Fittings',
    image: '/images/service-door-carving.jpg',
    alt: 'Traditional carved solid wood entrance door design inspiration',
    aspect: 'square',
    serviceValue: 'Main Door & Wood Carving',
  },
  {
    id: 'aluminium-upvc-windows',
    title: 'Aluminium & UPVC Window Concept',
    category: 'Doors & Windows',
    conceptNote: 'Representative Design Concept — Slim-Profile Architectural Glazing',
    materialFocus: 'Anodised Espresso Aluminium · Acoustic UPVC Frames',
    image: '/images/service-aluminium.jpg',
    alt: 'Modern slim-profile aluminium sliding glass doors and windows design inspiration',
    aspect: 'wide',
    serviceValue: 'Aluminium Work',
  },
  {
    id: 'wooden-wall-panelling',
    title: 'Wooden Wall Panelling Concept',
    category: 'Woodwork',
    conceptNote: 'Representative Design Concept — Architectural Slat Feature Wall',
    materialFocus: 'Solid Timber Slats · Linear LED Integration · Matte Finish',
    image: '/images/gallery-panelling.jpg',
    alt: 'Vertical wooden slat wall panelling with warm linear lighting design inspiration',
    aspect: 'square',
    serviceValue: 'Main Wood Work',
  },
];
