import { MenuCategory, MenuSectionData, RestaurantConfig } from './types';

export const RESTAURANT_CONFIG: RestaurantConfig = {
  name: "5-Star",
  whatsappNumber: "919606650525",
  currencySymbol: "₹",
};

export const CATEGORIES: MenuCategory[] = [
  { id: 'grab', label: 'Grab & Eat' },
  { id: 'snack', label: 'Snack Attack' },
  { id: 'classic', label: 'Classic Chicken' },
  { id: 'veggie', label: 'Veggie Surprise' },
];

export const MENU_SECTIONS: MenuSectionData[] = [
  {
    categoryId: 'grab',
    title: 'Grab & Eat',
    description: 'Quick bites for the hungry.',
    imageUrls: [
      '/images/menu1.png',
    ]
  },
  {
    categoryId: 'snack',
    title: 'Snack Attack',
    description: 'Perfect for sharing while you wait.',
    imageUrls: [
      '/images/menu2.png',
    ]
  },
  {
    categoryId: 'classic',
    title: 'Classic Chicken',
    description: 'All time favorites.',
    imageUrls: [
      '/images/menu3.jpg',
    ]
  },
  {
    categoryId: 'veggie',
    title: 'Veggie Surprise',
    description: 'Delicious vegetarian options.',
    imageUrls: [
      '/images/menu4.jpg',
    ]
  },
];