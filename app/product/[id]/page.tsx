import { notFound } from 'next/navigation';
import Link from 'next/link';
import { products } from '@/data/products';
import ProductImageLarge from '@/components/ProductImageLarge';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find(p => p.id === parseInt(params.id));

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="mb-6 text-sm">
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            Главная
          </Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-600">{product.name}</span>
        </nav>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative">
              <ProductImageLarge 
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg"
                fallbackSeed={product.id.toString()}
              />
              {!product.inStock && (
                <div className="absolute top-4 right-4">
                  <span className="out-of-stock">Нет в наличии</span>
                </div>
              )}
            </div>

            <div>
              <div className="mb-4">
                <span className="text-sm text-gray-500">{product.category}</span>
                <h1 className="text-3xl font-bold text-gray-900 mt-2">{product.name}</h1>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-blue-600">
                  {product.price.toLocaleString('ru-RU')} ₽
                </span>
              </div>

              <div className="mb-6">
                <h2 className="text-lg font-semibold mb-2">Описание</h2>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              <div className="mb-6">
                <span className={product.inStock ? 'in-stock' : 'out-of-stock'}>
                  {product.inStock ? 'В наличии' : 'Нет в наличии'}
                </span>
              </div>

              <div className="flex gap-4">
                <button 
                  className={`flex-1 py-3 px-6 rounded-lg font-medium transition-colors ${
                    product.inStock 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={!product.inStock}
                >
                  {product.inStock ? 'Добавить в корзину' : 'Недоступно'}
                </button>
                <Link 
                  href="/"
                  className="py-3 px-6 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Вернуться к покупкам
                </Link>
              </div>
            </div>
          </div>

          {product.specifications && (
            <div className="specifications">
              <h3>Характеристики</h3>
              <table>
                <tbody>
                  {Object.entries(product.specifications as Record<string, string>).map((entry) => {
                    const key = entry[0];
                    const value = entry[1];
                    return (
                      <tr key={key}>
                        <td>{key}</td>
                        <td>{value}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}
