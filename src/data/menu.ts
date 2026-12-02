import type { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Old Dhaka Biryani',
    description:
      'Fragrant basmati layered with slow-cooked beef, saffron and crispy onions.',
    price: 14,
    category: 'Main',
    spicy: true,
  },
  {
    id: 2,
    name: 'Grilled Hilsha',
    description:
      'The king of fish, marinated in mustard and herbs, grilled to order.',
    price: 18,
    category: 'Grill',
  },
  {
    id: 3,
    name: 'Butter Chicken',
    description: 'Tandoor-roasted chicken folded into a rich tomato-butter gravy.',
    price: 13,
    category: 'Main',
  },
  {
    id: 4,
    name: 'Vegetable Khichuri',
    description:
      'Comforting lentil and rice khichuri with seasonal vegetables and ghee.',
    price: 9,
    category: 'Vegetarian',
  },
  {
    id: 5,
    name: 'Beef Kala Bhuna',
    description: 'Chattogram-style beef slow-braised in dark spices until it melts.',
    price: 15,
    category: 'Main',
    spicy: true,
  },
  {
    id: 6,
    name: 'Firni Dessert',
    description: 'Chilled rice pudding with pistachio — the perfect sweet ending.',
    price: 5,
    category: 'Dessert',
  },
];

export const guestOptions: string[] = [
  '2 Guests',
  '3 Guests',
  '4 Guests',
  '5 Guests',
  '6+ Guests',
];

export const timeSlots: string[] = [
  '12:30 PM',
  '1:30 PM',
  '7:00 PM',
  '8:00 PM',
  '9:00 PM',
];
