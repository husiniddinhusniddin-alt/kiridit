import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';

interface ProductProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    installmentPrice?: number;
    discount?: number;
    isNew?: boolean;
    isPopular?: boolean;
  };
}

export const ProductCard = ({ product }: ProductProps) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-4 hover:shadow-xl transition-all duration-300 group relative flex flex-col h-full">
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {product.discount && (
          <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
            -{product.discount}%
          </span>
        )}
        {product.isNew && (
          <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-md">
            Yangi
          </span>
        )}
      </div>

      {/* Favorite Button */}
      <button className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100 sm:opacity-100">
        <Heart size={20} />
      </button>

      {/* Image */}
      <Link to={`/mahsulot/${product.id}`} className="block relative aspect-square mb-4 rounded-xl overflow-hidden bg-slate-50">
        <img 
          src={product.image} 
          alt={product.name}
          className="object-contain w-full h-full p-4 group-hover:scale-105 transition-transform duration-500"
        />
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1">
        <Link to={`/mahsulot/${product.id}`} className="text-slate-800 font-semibold hover:text-primary line-clamp-2 mb-2">
          {product.name}
        </Link>
        
        <div className="mt-auto">
          {product.installmentPrice && (
            <div className="bg-primary/10 text-primary text-xs font-semibold py-1.5 px-3 rounded-lg inline-block mb-3">
              Oyiga {Math.round(product.installmentPrice / 12).toLocaleString()} so'mdan
            </div>
          )}
          
          <div className="flex items-end justify-between gap-2">
            <div>
              {product.discount ? (
                <>
                  <span className="text-slate-400 text-sm line-through block">
                    {product.price.toLocaleString()} so'm
                  </span>
                  <span className="text-lg font-bold text-slate-900">
                    {(product.price - (product.price * (product.discount / 100))).toLocaleString()} so'm
                  </span>
                </>
              ) : (
                <span className="text-lg font-bold text-slate-900">
                  {product.price.toLocaleString()} so'm
                </span>
              )}
            </div>
            
            <button className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center hover:bg-primary transition-colors flex-shrink-0">
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
