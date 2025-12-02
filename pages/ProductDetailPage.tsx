import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { Star, Truck, ShieldCheck, Heart } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  
  // Find product
  const product = MOCK_PRODUCTS.find(p => p.slug === slug);
  
  // Related products logic (simple category match)
  const relatedProducts = MOCK_PRODUCTS
    .filter(p => p.category === product?.category && p.id !== product?.id)
    .slice(0, 4);

  useEffect(() => {
    // Reset quantity on navigation
    setQuantity(1);
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold">Producto no encontrado</h2>
      </div>
    );
  }

  const handleAddToCart = () => {
    // In a real app, we might add specific logic for quantity adding
    for(let i = 0; i < quantity; i++) {
        addToCart(product);
    }
  };

  return (
    <div className="pt-8 pb-20">
      <div className="container mx-auto px-4">
        {/* Breadcrumbs */}
        <nav className="text-xs text-gray-500 mb-8 uppercase tracking-wider">
          <Link to="/" className="hover:text-black">Inicio</Link> / 
          <Link to="/products" className="hover:text-black mx-1">Productos</Link> / 
          <span className="text-black font-bold mx-1">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-[4/5] bg-gray-100 w-full overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {/* Thumbnail Strip (Mock) */}
            <div className="grid grid-cols-4 gap-4">
                {[1,2,3,4].map(i => (
                    <div key={i} className={`aspect-square bg-gray-50 cursor-pointer border ${i === 1 ? 'border-black' : 'border-transparent'}`}>
                        <img src={product.image} alt="Thumbnail" className="w-full h-full object-cover opacity-80 hover:opacity-100" />
                    </div>
                ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="flex justify-between items-start mb-2">
               <h1 className="text-3xl md:text-4xl font-extrabold uppercase leading-none">{product.name}</h1>
               <button className="text-gray-400 hover:text-brand-magenta transition-colors"><Heart /></button>
            </div>
            
            <div className="flex items-center space-x-2 mb-6">
               <div className="flex text-brand-magenta">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "#E31837" : "none"} />
                ))}
              </div>
              <span className="text-sm font-bold border-b border-black cursor-pointer hover:text-brand-magenta hover:border-brand-magenta transition-colors">
                  {product.reviews} Reseñas
              </span>
            </div>

            <p className="text-2xl font-bold mb-6">${product.price.toFixed(2)}</p>

            <p className="text-gray-600 mb-8 leading-relaxed">
              {product.description}
            </p>
            
            {/* Shade Selector Mock */}
            <div className="mb-8">
                <span className="block text-sm font-bold uppercase mb-2">Selecciona Tono: <span className="text-gray-500 font-normal">Classic Ivory</span></span>
                <div className="flex flex-wrap gap-2">
                    {[...Array(8)].map((_, i) => (
                        <div 
                            key={i} 
                            className={`w-8 h-8 rounded-full cursor-pointer border-2 ${i === 0 ? 'border-black' : 'border-gray-200'}`}
                            style={{ backgroundColor: `hsl(${30 + i * 10}, 60%, ${80 - i * 5}%)` }}
                        ></div>
                    ))}
                </div>
            </div>

            <div className="flex items-center space-x-4 mb-8">
               <div className="flex border border-gray-300 h-12 w-32">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="flex-1 hover:bg-gray-50"
                  >-</button>
                  <div className="flex-1 flex items-center justify-center font-bold">{quantity}</div>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="flex-1 hover:bg-gray-50"
                  >+</button>
               </div>
               <button 
                 onClick={handleAddToCart}
                 className="flex-1 bg-brand-black text-white h-12 font-bold uppercase tracking-widest hover:bg-brand-magenta transition-colors"
               >
                 Añadir
               </button>
            </div>

            {/* Value Props */}
            <div className="grid grid-cols-2 gap-4 border-t border-b border-gray-200 py-6 text-sm">
                <div className="flex items-center space-x-2">
                    <Truck size={18} />
                    <span>Envío gratis más de $35</span>
                </div>
                <div className="flex items-center space-x-2">
                    <ShieldCheck size={18} />
                    <span>Pago seguro</span>
                </div>
            </div>

            {/* Ingredients Accordion Mock */}
            <div className="mt-8">
                <h3 className="font-bold uppercase mb-2 text-sm">Ingredientes</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                    {product.ingredients?.join(', ') || "Dimethicone, Aqua, Glycerin, Silica."}
                </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
            <div className="mt-24">
                <h2 className="text-2xl font-bold uppercase mb-8 text-center">También te puede gustar</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {relatedProducts.map(p => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </div>
        )}
      </div>
    </div>
  );
};