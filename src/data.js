import Headphone from './assets/headphones-with-minimalist-monochrome-background.jpg';
import Watch from './assets/close-up-woman-with-watch.jpg'
import Speaker from './assets/managing-smart-speakers-concept.jpg'

export const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 2999,
    rating: 4.3,
    image: Headphone,
    comments: ['Great sound!', 'Very comfortable.'],
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 4999,
    rating: 3,
    image: Watch,
    comments: ['Battery lasts long.', 'Looks premium.'],
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: 1999,
    rating: 4,
    image: Speaker,
    comments: ['Good bass.', 'Sleek design.'],
  },
];
