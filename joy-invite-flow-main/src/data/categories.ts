export type CategoryType = 'electronics' | 'clothing';

export interface SubCategory {
  id: string;
  name: string;
  parentType: CategoryType;
  icon: string;
}

export const electronicsCategories: SubCategory[] = [
  { id: 'mobiles', name: 'Mobiles', parentType: 'electronics', icon: '📱' },
  { id: 'laptops', name: 'Laptops', parentType: 'electronics', icon: '💻' },
  { id: 'accessories', name: 'Accessories', parentType: 'electronics', icon: '🎧' },
];

export const clothingCategories: SubCategory[] = [
  { id: 'men', name: 'Men', parentType: 'clothing', icon: '👔' },
  { id: 'women', name: 'Women', parentType: 'clothing', icon: '👗' },
  { id: 'kids', name: 'Kids', parentType: 'clothing', icon: '🧒' },
];

export const allCategories = [...electronicsCategories, ...clothingCategories];
