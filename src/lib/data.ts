import { Product } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImageUrl = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    return image ? image.imageUrl : 'https://picsum.photos/seed/error/600/600';
}

const products: Product[] = [
  {
    id: '1',
    name: 'Aura Wireless Headphones',
    description: 'Experience immersive sound with these noise-cancelling wireless headphones. Featuring a 30-hour battery life and a comfortable, lightweight design.',
    price: 199.99,
    images: [getImageUrl('p1_1'), getImageUrl('p1_2')],
    category: 'Electronics',
    stock: 15,
    reviews: [
      { rating: 5, text: 'Amazing sound quality!', author: 'John D.' },
      { rating: 4, text: 'Very comfortable for long wear.', author: 'Jane S.' },
    ],
  },
  {
    id: '2',
    name: 'Nomad Leather Backpack',
    description: 'A stylish and durable backpack crafted from genuine leather. Perfect for daily commutes or weekend trips, with multiple compartments for all your essentials.',
    price: 149.50,
    images: [getImageUrl('p2_1')],
    category: 'Accessories',
    stock: 8,
    reviews: [
      { rating: 5, text: 'Looks great and holds so much.', author: 'Alex R.' },
    ],
  },
  {
    id: '3',
    name: 'Chrono Smartwatch',
    description: 'Track your fitness, receive notifications, and stay connected with this sleek smartwatch. Features a vibrant AMOLED display and a 7-day battery life.',
    price: 249.00,
    images: [getImageUrl('p3_1'), getImageUrl('p3_2')],
    category: 'Electronics',
    stock: 22,
    reviews: [
      { rating: 5, text: 'The best smartwatch I have owned.', author: 'Emily W.' },
      { rating: 4, text: 'Battery life is impressive.', author: 'Michael B.' },
    ],
  },
  {
    id: '4',
    name: 'PureFlow Electric Kettle',
    description: 'Boil water in minutes with this elegant and efficient electric kettle. Features variable temperature control for the perfect cup of tea or coffee.',
    price: 79.99,
    images: [getImageUrl('p4_1')],
    category: 'Home',
    stock: 0,
    reviews: [
      { rating: 5, text: 'Heats up so fast!', author: 'Sarah L.' },
    ],
  },
  {
    id: '5',
    name: 'SoundWave Portable Speaker',
    description: 'Take your music anywhere with this compact and powerful Bluetooth speaker. Water-resistant and durable, it provides up to 12 hours of playtime.',
    price: 59.99,
    images: [getImageUrl('p5_1')],
    category: 'Electronics',
    stock: 30,
    reviews: [
        { rating: 4, text: 'Great sound for its size.', author: 'Chris P.' },
    ],
  },
  {
    id: '6',
    name: 'ErgoFlex Office Chair',
    description: 'Stay comfortable and productive with this ergonomic office chair. Fully adjustable with lumbar support to promote healthy posture throughout your workday.',
    price: 320.00,
    images: [getImageUrl('p6_1')],
    category: 'Office',
    stock: 5,
    reviews: [
        { rating: 5, text: 'My back pain is gone!', author: 'Jessica M.' },
        { rating: 5, text: 'Worth every penny.', author: 'David H.' },
    ],
  },
  {
    id: '7',
    name: 'MorningBrew Smart Coffee Maker',
    description: 'Brew the perfect cup of coffee from your phone. This smart coffee maker lets you schedule brewing times and customize your coffee strength.',
    price: 129.99,
    images: [getImageUrl('p7_1'), getImageUrl('p7_2')],
    category: 'Home',
    stock: 12,
    reviews: [
        { rating: 4, text: 'A great addition to my smart home.', author: 'Amanda K.' },
    ],
  },
  {
    id: '8',
    name: 'Raptor Gaming Mouse',
    description: 'Gain a competitive edge with this high-precision gaming mouse. Features a lightweight design, customizable RGB lighting, and programmable buttons.',
    price: 89.99,
    images: [getImageUrl('p8_1')],
    category: 'Electronics',
    stock: 18,
    reviews: [
        { rating: 5, text: 'Super responsive and comfortable.', author: 'Kevin T.' },
    ],
  },
];

export function getProducts(): Product[] {
  return products;
}

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}
