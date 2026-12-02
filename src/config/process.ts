export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Consultation',
    description:
      "Understand the customer's requirements, preferences and space.",
  },
  {
    step: '02',
    title: 'Design & Planning',
    description:
      'Develop suitable design concepts and material options.',
  },
  {
    step: '03',
    title: 'Craftsmanship',
    description:
      'Bring the selected design to life with attention to detail.',
  },
  {
    step: '04',
    title: 'Final Finishing',
    description:
      'Present the finished space with care and precision.',
  },
];

export const aboutPrinciples: string[] = [
  'Personalised Interior Solutions',
  'Attention to Detail',
  'Functional Designs',
  'Quality-Focused Craftsmanship',
];

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: 'compass' | 'layers' | 'sparkles' | 'layout' | 'heartHandshake';
}

export const whyChooseUsItems: WhyChooseUsItem[] = [
  {
    id: 'customised-designs',
    title: 'Customised Designs',
    description:
      'Every layout, woodwork detail and finish is tailored to your home’s architecture and daily routine.',
    iconName: 'compass',
  },
  {
    id: 'quality-materials',
    title: 'Quality-Focused Materials',
    description:
      'Thoughtful selection of seasoned timber, durable plywood, aluminium and UPVC profiles built for longevity.',
    iconName: 'layers',
  },
  {
    id: 'attention-to-detail',
    title: 'Attention to Detail',
    description:
      'Clean joinery, aligned grain patterns, smooth hardware and refined edge finishing across every surface.',
    iconName: 'sparkles',
  },
  {
    id: 'practical-solutions',
    title: 'Practical Interior Solutions',
    description:
      'Balanced aesthetics and smart storage that make kitchens, bedrooms and living areas effortless to live in.',
    iconName: 'layout',
  },
  {
    id: 'customer-focused',
    title: 'Customer-Focused Approach',
    description:
      'Clear communication from initial space assessment to final handover, keeping your priorities at the centre.',
    iconName: 'heartHandshake',
  },
];
