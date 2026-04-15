import { MenuItem } from './types';

import signatureLatte from './assets/signature-latte.jpeg';
import urbanColdBrew from './assets/urban-cold-brew.jpeg';
import lavenderHoneyLatte from './assets/lavender-honey-latte.jpeg';
import ceremonialMatcha from './assets/ceremonial-matcha.jpeg';
import avocadoUrbanToast from './assets/avocado-urban-toast.jpeg';
import pestoTurkeyMelt from './assets/pesto-turkey-melt.jpeg';
import artisanCroissant from './assets/artisan-croissant.jpeg';
import mixedBerryTart from './assets/mixed-berry-tart.jpeg';
import ourStory from './assets/ourstory.jpeg';
import coffeeBeans from './assets/coffeebeans.jpeg';
import splash from './assets/splash.jpeg';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Signature Latte',
    description: 'Our house blend espresso with silky steamed milk and a touch of urban magic.',
    price: 5.50,
    category: 'coffee',
    image: signatureLatte,
    isPopular: true
  },
  {
    id: '2',
    name: 'Urban Cold Brew',
    description: '18-hour steep for a smooth, bold, and refreshing kick.',
    price: 6.00,
    category: 'coffee',
    image: urbanColdBrew,
    isPopular: true
  },
  {
    id: '3',
    name: 'Lavender Honey Latte',
    description: 'Floral notes of lavender paired with local honey and creamy milk.',
    price: 6.50,
    category: 'coffee',
    image: lavenderHoneyLatte
  },
  {
    id: '4',
    name: 'Ceremonial Matcha',
    description: 'Whisked to perfection, vibrant green tea with your choice of milk.',
    price: 6.25,
    category: 'tea',
    image: ceremonialMatcha
  },
  {
    id: '5',
    name: 'Avocado Urban Toast',
    description: 'Sourdough, smashed avocado, heirloom tomatoes, and microgreens.',
    price: 12.00,
    category: 'food',
    image: avocadoUrbanToast,
    isPopular: true
  },
  {
    id: '6',
    name: 'Pesto Turkey Melt',
    description: 'Grilled sourdough with turkey, provolone, and house-made pesto.',
    price: 14.50,
    category: 'food',
    image: pestoTurkeyMelt
  },
  {
    id: '7',
    name: 'Artisan Croissant',
    description: 'Flaky, buttery layers baked fresh every morning.',
    price: 4.75,
    category: 'pastry',
    image: artisanCroissant
  },
  {
    id: '8',
    name: 'Mixed Berry Tart',
    description: 'Sweet pastry shell filled with vanilla cream and seasonal berries.',
    price: 7.50,
    category: 'pastry',
    image: mixedBerryTart
  }
];

export const IMAGES = {
  LOGO: 'https://storage.googleapis.com/mper-static/ais/coffee-shop/logo.png',
  HERO: ourStory,
  SPLASH: splash,
  MACCHIATO: coffeeBeans
};
