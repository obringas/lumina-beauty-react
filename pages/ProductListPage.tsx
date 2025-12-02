import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { MOCK_PRODUCTS, CATEGORIES } from '../constants';
import { Filter } from 'lucide-react';

export const ProductListPage = () => {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [sortBy, setSortBy] = useState('featured');
  
  // Parse query params for initial filter if needed (simple implementation)
  const location = useLocation();
  
  const filteredProducts = useMemo(() => {
    let products = [...MOCK_PRODUCTS];
    
    if (activeCategory !== 'Todos') {
      products = products.filter(p => p.category === activeCategory);
    }

    if (sortBy === 'price-low') {
      products.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      products.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      products.sort((a, b) => b.rating - a.rating);
    }
    
    return products;
  }, [activeCategory, sortBy]);

  return (
    <div className="pt-8 pb-20">
      {/* Header */}
      <div className="bg-brand-gray py-12 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight mb-4">Todo el Catálogo</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Explora nuestra gama completa de maquillaje de alto rendimiento. Desde bases de larga duración hasta colores de labios saturados.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 pb-4 border-b border-gray-200">
          
          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-4 md:mb-0 justify-center">
             {CATEGORIES.map(cat => (
               <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-sm font-bold uppercase tracking-wider border transition-colors ${
                  activeCategory === cat 
                  ? 'bg-black text-white border-black' 
                  : 'bg-white text-gray-500 border-gray-200 hover:border-black hover:text-black'
                }`}
               >
                 {cat}
               </button>
             ))}
          </div>

          {/* Sort */}
          <div className="flex items-center space-x-2">
            <span className="text-sm font-bold text-gray-500 flex items-center">
              <Filter size={16} className="mr-1" /> Ordenar por:
            </span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm font-bold uppercase border-none focus:ring-0 cursor-pointer bg-transparent"
            >
              <option value="featured">Destacados</option>
              <option value="price-low">Precio: Menor a Mayor</option>
              <option value="price-high">Precio: Mayor a Menor</option>
              <option value="rating">Mejor Valorados</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
           <div className="text-center py-20">
             <h3 className="text-xl font-bold">No se encontraron productos.</h3>
             <p className="text-gray-500">Intenta ajustar tus filtros.</p>
           </div>
        )}
      </div>
    </div>
  );
};