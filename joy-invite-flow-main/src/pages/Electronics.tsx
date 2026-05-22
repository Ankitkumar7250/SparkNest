import { useState, useMemo } from 'react';
import { electronicsCategories } from '@/data/categories';
import { getProductsByCategory, getProductsBySubCategory } from '@/data/products';
import CategoryFilter from '@/components/products/CategoryFilter';
import ProductGrid from '@/components/products/ProductGrid';

export default function Electronics() {
  const [selected, setSelected] = useState<string | null>(null);

  const products = useMemo(
    () => (selected ? getProductsBySubCategory(selected) : getProductsByCategory('electronics')),
    [selected]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight">Electronics</h1>
      <p className="mt-1 text-muted-foreground">Explore the latest tech — from flagship phones to must-have accessories.</p>
      <div className="mt-6">
        <CategoryFilter categories={electronicsCategories} selected={selected} onSelect={setSelected} />
      </div>
      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
