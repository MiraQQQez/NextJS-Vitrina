import Link from 'next/link';
import { products } from '@/data/products';
import ProductImage from '@/components/ProductImage';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Популярные товары</h2>
          <p className="text-gray-600">Лучшие предложения этого месяца</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link 
              key={product.id} 
              href={`/product/${product.id}`}
              className="product-card block"
            >
              <div className="relative">
                <ProductImage 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-48 object-cover"
                  fallbackSeed={product.id.toString()}
                />
                {!product.inStock && (
                  <div className="absolute top-2 right-2">
                    <span className="out-of-stock">Нет в наличии</span>
                  </div>
                )}
              </div>
              <div className="product-card-content">
                <div className="category">{product.category}</div>
                <h3 className="line-clamp-2">{product.name}</h3>
                <div className="flex items-center justify-between mt-3">
                  <span className="price">{product.price.toLocaleString('ru-RU')} ₽</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
