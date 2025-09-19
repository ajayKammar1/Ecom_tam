import { Product, Review } from '../types';

export const categories = [
  {
    name: 'Silk Sarees',
    subcategories: ['Banarasi Silk', 'Kanchipuram Silk', 'Mysore Silk', 'Tussar Silk']
  },
  {
    name: 'Cotton Sarees',
    subcategories: ['Handloom Cotton', 'Printed Cotton', 'Block Print', 'Organic Cotton']
  },
  {
    name: 'Designer Sarees',
    subcategories: ['Embroidered', 'Sequin Work', 'Mirror Work', 'Contemporary']
  },
  {
    name: 'Bridal Sarees',
    subcategories: ['Heavy Work', 'Gold Zari', 'Red Bridal', 'Pink Bridal']
  },
  {
    name: 'Casual Sarees',
    subcategories: ['Daily Wear', 'Office Wear', 'Party Wear', 'Lightweight']
  },
  {
    name: 'Regional Sarees',
    subcategories: ['Bengali', 'Gujarati', 'South Indian', 'Rajasthani']
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Royal Banarasi Silk Saree in Deep Maroon',
    price: 8999,
    originalPrice: 12999,
    discount: 31,
    images: [
      'https://images.pexels.com/photos/8471891/pexels-photo-8471891.jpeg',
      'https://images.pexels.com/photos/8471892/pexels-photo-8471892.jpeg'
    ],
    category: 'Silk Sarees',
    subcategory: 'Banarasi Silk',
    fabric: 'Pure Silk',
    colors: ['Maroon', 'Gold', 'Red'],
    sizes: ['One Size'],
    description: 'Exquisite handwoven Banarasi silk saree featuring traditional gold zari work. Perfect for weddings and special occasions.',
    careInstructions: 'Dry clean only. Store in a cool, dry place.',
    inStock: true,
    rating: 4.8,
    reviewCount: 124,
    features: ['Handwoven', 'Gold Zari Work', 'Traditional Design', 'Premium Quality'],
    isHotSelling: true,
    isTrending: true,
    isFeatured: true
  },
  {
    id: '2',
    name: 'Elegant Cotton Handloom Saree with Block Print',
    price: 2499,
    originalPrice: 3499,
    discount: 29,
    images: [
      'https://images.pexels.com/photos/8471893/pexels-photo-8471893.jpeg'
    ],
    category: 'Cotton Sarees',
    subcategory: 'Handloom Cotton',
    fabric: 'Cotton',
    colors: ['Blue', 'White', 'Indigo'],
    sizes: ['One Size'],
    description: 'Beautiful handloom cotton saree with traditional block print patterns. Comfortable for daily wear.',
    careInstructions: 'Machine wash cold. Do not bleach.',
    inStock: true,
    rating: 4.5,
    reviewCount: 89,
    features: ['Handloom', 'Block Print', 'Breathable', 'Easy Care'],
    isHotSelling: true
  },
  {
    id: '3',
    name: 'Designer Embroidered Georgette Saree',
    price: 5999,
    originalPrice: 8999,
    discount: 33,
    images: [
      'https://images.pexels.com/photos/8471894/pexels-photo-8471894.jpeg'
    ],
    category: 'Designer Sarees',
    subcategory: 'Embroidered',
    fabric: 'Georgette',
    colors: ['Royal Blue', 'Gold', 'Navy'],
    sizes: ['One Size'],
    description: 'Stunning designer georgette saree with intricate embroidery work. Perfect for parties and celebrations.',
    careInstructions: 'Dry clean recommended.',
    inStock: true,
    rating: 4.7,
    reviewCount: 156,
    features: ['Designer Work', 'Embroidered', 'Party Wear', 'Elegant'],
    isTrending: true
  },
  {
    id: '4',
    name: 'Traditional Kanchipuram Silk Wedding Saree',
    price: 15999,
    originalPrice: 19999,
    discount: 20,
    images: [
      'https://images.pexels.com/photos/8471895/pexels-photo-8471895.jpeg'
    ],
    category: 'Bridal Sarees',
    subcategory: 'Heavy Work',
    fabric: 'Kanchipuram Silk',
    colors: ['Red', 'Gold', 'Maroon'],
    sizes: ['One Size'],
    description: 'Magnificent Kanchipuram silk saree with heavy gold zari work. A perfect choice for brides.',
    careInstructions: 'Dry clean only. Handle with care.',
    inStock: true,
    rating: 4.9,
    reviewCount: 78,
    features: ['Bridal Special', 'Heavy Zari Work', 'Traditional', 'Premium Silk'],
    isFeatured: true
  },
  {
    id: '5',
    name: 'Casual Linen Saree with Border Design',
    price: 1899,
    originalPrice: 2499,
    discount: 24,
    images: [
      'https://images.pexels.com/photos/8471896/pexels-photo-8471896.jpeg'
    ],
    category: 'Casual Sarees',
    subcategory: 'Daily Wear',
    fabric: 'Linen',
    colors: ['Beige', 'Brown', 'Cream'],
    sizes: ['One Size'],
    description: 'Comfortable linen saree with elegant border design. Perfect for office and casual occasions.',
    careInstructions: 'Machine wash gentle cycle.',
    inStock: true,
    rating: 4.3,
    reviewCount: 45,
    features: ['Comfortable', 'Office Wear', 'Easy Care', 'Elegant Border'],
    isHotSelling: true
  },
  {
    id: '6',
    name: 'Bengali Tant Cotton Saree',
    price: 1299,
    originalPrice: 1799,
    discount: 28,
    images: [
      'https://images.pexels.com/photos/8471897/pexels-photo-8471897.jpeg'
    ],
    category: 'Regional Sarees',
    subcategory: 'Bengali',
    fabric: 'Tant Cotton',
    colors: ['White', 'Red', 'Yellow'],
    sizes: ['One Size'],
    description: 'Authentic Bengali tant cotton saree with traditional red border. A cultural classic.',
    careInstructions: 'Hand wash preferred.',
    inStock: true,
    rating: 4.6,
    reviewCount: 67,
    features: ['Authentic Bengali', 'Traditional', 'Lightweight', 'Cultural'],
    isTrending: true
  }
];

export const reviews: Review[] = [
  {
    id: '1',
    userId: '1',
    userName: 'Priya Sharma',
    rating: 5,
    comment: 'Absolutely beautiful saree! The quality is exceptional and the color is exactly as shown.',
    date: '2024-01-15',
    verified: true
  },
  {
    id: '2',
    userId: '2',
    userName: 'Meera Patel',
    rating: 4,
    comment: 'Good quality fabric and fast delivery. Very satisfied with my purchase.',
    date: '2024-01-10',
    verified: true
  }
];