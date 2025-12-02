import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group flex flex-col h-full bg-white border border-transparent hover:border-gray-100 hover:shadow-xl transition-all duration-300">
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[4/5] bg-gray-100">
        {product.isNew && (
          <span className="absolute top-0 left-0 bg-brand-magenta text-white text-xs font-bold px-3 py-1 z-10 uppercase tracking-widest">
            Nuevo
          </span>
        )}
        {product.isBestSeller && !product.isNew && (
          <span className="absolute top-0 left-0 bg-brand-gold text-brand-black text-xs font-bold px-3 py-1 z-10 uppercase tracking-widest">
            Más Vendido
          </span>
        )}
        <Link to={`/products/${product.slug}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </Link>
        
        {/* Quick Add Button (Desktop Hover) */}
        <button
          onClick={() => addToCart(product)}
          className="absolute bottom-0 left-0 right-0 bg-brand-black text-white py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 font-bold uppercase tracking-wider flex items-center justify-center space-x-2"
        >
          <ShoppingCart size={16} />
          <span>Añadir al Carrito</span>
        </button>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center space-x-1 mb-1">
          <div className="flex text-brand-magenta">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={12}
                fill={i < Math.floor(product.rating) ? "#E31837" : "none"}
                className={i < Math.floor(product.rating) ? "text-brand-magenta" : "text-gray-300"}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        <h3 className="text-lg font-bold leading-tight mb-1 uppercase">
          <Link to={`/products/${product.slug}`} className="hover:text-brand-magenta transition-colors">
            {product.name}
          </Link>
        </h3>
        <p className="text-sm text-gray-500 mb-2">{product.shades} Tonos</p>
        
        <div className="mt-auto flex justify-between items-center">
          <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};