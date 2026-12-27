export const business = {
  name: 'Future Design Interior',
  whatsapp: (import.meta.env.VITE_WHATSAPP_NUMBER || '918247429740').replace(/\D/g, ''),
  address: 'Pendurthi, opposite Veterinary Hospital, Visakhapatnam, Andhra Pradesh',
  email: 'FutureDesign@gmail.com',
  instagram: import.meta.env.VITE_INSTAGRAM_URL || '',
  contacts: [
    { name: 'Yaswanth', number: '8247429740' },
    { name: 'Trinadh', number: '8639157928' },
  ],
};

export const nav = [
  ['Home', 'home'], ['About', 'about'], ['Services', 'services'],
  ['Projects', 'projects'], ['Contact', 'contact'],
];

export const services = [
  { title: 'Living Room Interiors', image: 'living-lit', position: 'center 70%', description: 'Feature walls, lighting and storage planned together.' },
  { title: 'TV Unit Designs', image: 'living-tv-wall', position: 'center 62%', description: 'Marble-look panels, display units and concealed storage.' },
  { title: 'Decorative Wall Panels', image: 'vanity', position: 'center 45%', description: 'Fluted finishes that bring depth to walls and cabinetry.' },
  { title: 'Modern Wardrobes', image: 'wardrobe-navy', position: 'center 81%', description: 'Fitted cupboards with finishes tailored to the room.' },
  { title: 'Bedroom Interiors', image: 'wardrobe-blue', position: 'center 69%', description: 'Integrated bedroom storage, ceiling details and lighting.' },
  { title: 'False Ceiling & Lighting', image: 'living-lit', position: 'center 15%', description: 'Recessed lights and LED accents that define the room.' },
  { title: 'Kitchen Cupboards', image: 'kitchen-detail', position: 'center 41%', description: 'Upper and lower cupboards designed around your kitchen.' },
];

export const serviceOptionsTitle = 'Panels, finishes & cupboards';
export const serviceOptions = [
  'PVC Panels',
  'Fluted Panels',
  'Polygranite Sheets',
  'Wallpapers',
  'Polywood',
  'UPVC Cupboards',
  'Kitchen Cupboards',
  'Plywood Cupboards',
];

export const additionalEnquiryOptions = serviceOptions.filter(
  option => !services.some(service => service.title === option),
);

export const projects = [
  {
    title: 'Modern Living Room Interior', category: 'Living room',
    description: 'Wood-look fluting frames a marble-finish TV wall. Warm backlighting picks out the panel above cream storage cabinets.',
    image: 'living-tv-wall', alt: 'Fluted TV wall with marble-look panel and cream cabinets',
    gallery: [
      ['living-tv-wall', 'The TV wall with fluted panels, display cabinets and lower storage'],
      ['living-lit', 'Warm TV-wall backlighting with the living room ceiling lights on'],
      ['living-before', 'The living room wall before the TV unit was fitted'],
    ],
  },
  {
    title: 'Modern Bedroom Wardrobe', category: 'Bedroom',
    description: 'Navy and cream wardrobe doors use angular gold-tone trim and matching handles. Overhead cupboards make use of the space above.',
    image: 'wardrobe-navy', alt: 'Navy and cream geometric wardrobe with gold-tone trim',
    gallery: [
      ['wardrobe-navy', 'Navy and cream wardrobe with geometric gold-tone trim'],
      ['wardrobe-blue', 'Blue and cream fitted wardrobe beside a window with built-in storage'],
      ['wardrobe-progress', 'The blue wardrobe and overhead cupboards during installation'],
    ],
  },
  {
    title: 'Fitted Kitchen Cupboards', category: 'Kitchen',
    description: 'Cream overhead cupboards, dark countertops and soft green tones frame an L-shaped work area.',
    image: 'kitchen-sage', alt: 'Fitted kitchen with cream cupboards, black counters and green walls',
    gallery: [
      ['kitchen-sage', 'Kitchen with fitted cupboards and green walls'],
      ['kitchen-wide', 'Wide view of the kitchen after the cupboards were fitted'],
      ['kitchen-detail', 'Close view of the cupboard hardware and marble-look backsplash'],
      ['kitchen-before', 'Kitchen counters and open shelving before cupboard fronts were fitted'],
    ],
    video: 'kitchen-tour',
  },
  {
    title: 'Fluted Vanity Detail', category: 'Wall panelling',
    description: 'Vertical wood-look fluting continues from the mirror wall to the cabinet below the countertop.',
    image: 'vanity', alt: 'Fluted vanity with a vessel sink, mirror and open shelving',
    gallery: [['vanity', 'Wood-look fluting on the vanity wall and cabinet during fitting']],
  },
];

export const steps = [
  ['Customer Enquiry', 'Tell us where your home is and which spaces you want to work on.'],
  ['Design Discussion', 'Share how you use the room, what you want to change and the finishes you like.'],
  ['Planning and Design', 'Discuss the layout, storage, materials and lighting before work begins.'],
  ['Interior Execution', 'Fit the agreed panels, cupboards and other interior elements on site.'],
  ['Project Completion', 'Review the fitted work and walk through the finished space together.'],
];

export const photo = (name) => `/media/${name}.webp`;
export const video = (name) => `/media/${name}.mp4`;
export const whatsapp = (message) => `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
