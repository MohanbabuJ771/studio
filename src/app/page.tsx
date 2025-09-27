import { Product } from '@/lib/types';
import { getProducts } from '@/lib/data';
import ProductCard from '@/components/product-card';
import ProductFilters from '@/components/product-filters';

type HomePageProps = {
  searchParams: {
    search?: string;
    category?: string;
  };
};

export default function Home({ searchParams }: HomePageProps) {
  const products: Product[] = getProducts();
  const categories = [...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = searchParams.search
      ? product.name.toLowerCase().includes(searchParams.search.toLowerCase())
      : true;
    const matchesCategory = searchParams.category && searchParams.category !== 'all'
      ? product.category === searchParams.category
      : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">Welcome to ShopWave</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Discover a curated selection of high-quality products designed to enhance your lifestyle.</p>
      </div>
      
      <ProductFilters categories={categories} />
      
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold">No Products Found</h2>
          <p className="text-muted-foreground mt-2">Try adjusting your search or filters to find what you're looking for.</p>
        </div>
      )}
    </div>
  );
}
