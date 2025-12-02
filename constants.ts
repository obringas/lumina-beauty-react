import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'SUPER STAY MATTE INK',
    slug: 'super-stay-matte-ink',
    category: 'Labios',
    price: 12.99,
    rating: 4.8,
    reviews: 1240,
    shades: 12,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop',
    description: 'Tinta tus labios con hasta 16 horas de mate líquido saturado. SuperStay Matte Ink™ cuenta con un aplicador de flecha único para una aplicación precisa y está disponible en una gama de tonos súper saturados.',
    isBestSeller: true,
    ingredients: ['Dimethicone', 'Trimethylsiloxysilicate', 'Isododecane', 'Nylon-611/Dimethicone Copolymer']
  },
  {
    id: '2',
    name: 'INSTANT AGE REWIND ERASER',
    slug: 'instant-age-rewind-eraser',
    category: 'Rostro',
    price: 14.50,
    rating: 4.6,
    reviews: 890,
    shades: 8,
    // Updated image to a concealer/foundation bottle
    image: 'https://images.unsplash.com/photo-1631730486784-5456119f69ae?q=80&w=800&auto=format&fit=crop',
    description: 'Este corrector borrador de ojeras crea instantáneamente un área de ojos radiante y fresca. Infundido con bayas de goji y Haloxyl™.',
    isBestSeller: true,
    ingredients: ['Aqua/Water', 'Cyclopentasiloxane', 'Dimethicone', 'Isododecane', 'Glycerin']
  },
  {
    id: '3',
    name: 'LASH SENSATIONAL SKY HIGH',
    slug: 'lash-sensational-sky-high',
    category: 'Ojos',
    price: 16.00,
    rating: 4.9,
    reviews: 2100,
    shades: 2,
    image: 'https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?q=80&w=800&auto=format&fit=crop',
    description: '¡Impacto de pestañas Sky High desde todos los ángulos! La máscara Lash Sensational Sky High ofrece volumen completo y longitud ilimitada.',
    isNew: true,
    ingredients: ['Isododecane', 'Cera Alba/Beeswax', 'Copernicia Cerifera Cera/Carnauba Wax', 'Disteardimonium Hectorite']
  },
  {
    id: '4',
    name: 'FIT ME MATTE + PORELESS',
    slug: 'fit-me-matte-poreless',
    category: 'Rostro',
    price: 10.99,
    rating: 4.5,
    reviews: 3500,
    shades: 40,
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=800&auto=format&fit=crop',
    description: 'Ideal para piel normal a grasa, nuestra exclusiva fórmula de base mate cuenta con micro-polvos para controlar el brillo y difuminar los poros.',
    isBestSeller: false,
    ingredients: ['Aqua/Water', 'Cyclohexasiloxane', 'Nylon-12', 'Isododecane', 'Alcohol Denat']
  },
  {
    id: '5',
    name: 'MASTER CHROME METALLIC',
    slug: 'master-chrome-metallic',
    category: 'Rostro',
    price: 11.50,
    rating: 4.7,
    reviews: 540,
    shades: 4,
    image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=800&auto=format&fit=crop',
    description: 'Sube la temperatura de tu look con un brillo metálico cálido. Cuenta con pigmentos reflectantes para un efecto cromado.',
    isNew: true,
    ingredients: ['Caprylic/Capric Triglyceride', 'Bis-Diglyceryl Polyacyladipate-2', 'Diisostearyl Malate', 'Phenyl Trimethicone']
  }
];

export const CATEGORIES = ['Todos', 'Rostro', 'Labios', 'Ojos'];