import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';

export interface Product {
  id: string;
  title: string;
  price: string;
  description: string;
  imageUrl: string;
  purchaseUrl: string;
}

interface ProductCarouselProps {
  products: Product[];
}

const ProductCarousel: React.FC<ProductCarouselProps> = ({ products }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? products.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === products.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handlePurchase = (url: string) => {
    window.open(url, '_blank');
  };

  if (products.length === 0) {
    return null;
  }

  const currentProduct = products[currentIndex];

  return (
    <div className="bg-gradient-to-br from-rose-500 via-pink-500 to-purple-500 rounded-2xl p-6 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12" />

      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">Featured Products</h3>
          <div className="flex space-x-2">
            <button
              onClick={handlePrevious}
              className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
              aria-label="Produto anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
              aria-label="Próximo produto"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mb-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-full md:w-1/3 aspect-square bg-white rounded-lg overflow-hidden flex items-center justify-center">
              <img
                src={currentProduct.imageUrl}
                alt={currentProduct.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://via.placeholder.com/300x300/ec4899/ffffff?text=Produto';
                }}
              />
            </div>

            <div className="flex-1 flex flex-col justify-between">
              <div className="mb-4">
                <h4 className="text-2xl font-bold mb-2">{currentProduct.title}</h4>
                <p className="text-3xl font-bold text-yellow-300 mb-3">
                  {currentProduct.price}
                </p>
                <p className="text-sm text-rose-100 leading-relaxed">
                  {currentProduct.description}
                </p>
              </div>

              <button
                onClick={() => handlePurchase(currentProduct.purchaseUrl)}
                className="w-full bg-white text-rose-600 px-6 py-3 rounded-lg font-bold hover:bg-rose-50 transition-colors flex items-center justify-center space-x-2 shadow-lg"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Buy Now</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center space-x-2">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'w-8 bg-white'
                  : 'w-2 bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Ir para produto ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCarousel;
