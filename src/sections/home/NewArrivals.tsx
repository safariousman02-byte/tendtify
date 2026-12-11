// src/sections/home/NewArrivals.tsx
import { getNewArrivals, type Product } from '../../features/products/api';
import { useAsync } from '../../features/products/hooks';
import ProductGrid from '../../features/products/ProductGrid';

export default function NewArrivals() {
  const { data, loading, error, retry } = useAsync<Product[]>(() => getNewArrivals(5));

  return (
    <ProductGrid
      title="New Arrivals"
      products={data}
      loading={loading}
      error={error}
      retry={retry}
    />
  );
}