import { Product } from '../lib/gemini';

export const MOCK_PRODUCTS: Product[] = [
  // Bikes
  {
    id: 'b1',
    name: 'Street Shredder BMX',
    category: 'bike',
    price: 450,
    description: 'Heavy-duty steel frame, perfect for street tricks and skatepark sessions.',
    stock: 5,
    popularity: 95,
    image: 'https://picsum.photos/seed/bmx/400/300'
  },
  {
    id: 'b2',
    name: 'Mountain Beast 29er',
    category: 'bike',
    price: 1200,
    description: 'Full suspension, hydraulic disc brakes, ready for the outback.',
    stock: 2,
    popularity: 80,
    image: 'https://picsum.photos/seed/mtb/400/300'
  },
  // Motorbikes
  {
    id: 'm1',
    name: 'Ghost Rider Chopper',
    category: 'motorbike',
    price: 8500,
    description: 'Custom built, matte black finish, loud and proud.',
    stock: 1,
    popularity: 90,
    image: 'https://picsum.photos/seed/chopper/400/300'
  },
  {
    id: 'm2',
    name: 'Dirt King 250cc',
    category: 'motorbike',
    price: 3200,
    description: 'Lightweight, high torque, perfect for trail blazing.',
    stock: 3,
    popularity: 85,
    image: 'https://picsum.photos/seed/dirtbike/400/300'
  },
  // Skateboards
  {
    id: 's1',
    name: 'Graffiti Soul Deck',
    category: 'skateboard',
    price: 65,
    description: '7-ply Canadian maple, custom graffiti artwork.',
    stock: 12,
    popularity: 98,
    image: 'https://picsum.photos/seed/deck/400/300'
  },
  {
    id: 's2',
    name: 'Pro Trucks (Pair)',
    category: 'skateboard',
    price: 45,
    description: 'High-strength aluminum, smooth grinding.',
    stock: 20,
    popularity: 88,
    image: 'https://picsum.photos/seed/trucks/400/300'
  },
  {
    id: 's3',
    name: 'Neon Wheels (Set of 4)',
    category: 'skateboard',
    price: 35,
    description: '99A hardness, perfect for street and park.',
    stock: 15,
    popularity: 92,
    image: 'https://picsum.photos/seed/wheels/400/300'
  },
  // Prepper / Camping
  {
    id: 'p1',
    name: 'Survivalist Backpack',
    category: 'prepper',
    price: 180,
    description: 'Waterproof, 50L capacity, MOLLE compatible.',
    stock: 8,
    popularity: 75,
    image: 'https://picsum.photos/seed/backpack/400/300'
  },
  {
    id: 'p2',
    name: 'Solar Power Station',
    category: 'prepper',
    price: 450,
    description: '500Wh capacity, multiple outputs, foldable solar panel included.',
    stock: 4,
    popularity: 82,
    image: 'https://picsum.photos/seed/solar/400/300'
  },
  {
    id: 'p3',
    name: 'Tactical Multi-Tool',
    category: 'prepper',
    price: 55,
    description: '18 tools in one, stainless steel, belt sheath included.',
    stock: 25,
    popularity: 90,
    image: 'https://picsum.photos/seed/multitool/400/300'
  }
];
