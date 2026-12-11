// src/sections/home/Trending.tsx
import { getTrendingProducts, type Product } from '../../features/products/api';
import { useAsync } from '../../features/products/hooks';
import ProductGrid from '../../features/products/ProductGrid';

export default function Trending() {
  const { data, loading, error, retry } = useAsync<Product[]>(() => getTrendingProducts(5));

  return (
    <ProductGrid
      title="Trending Now"
      products={data}
      loading={loading}
      error={error}
      retry={retry}
    />
  );
}