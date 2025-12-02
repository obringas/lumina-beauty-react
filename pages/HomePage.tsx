import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { MOCK_PRODUCTS } from '../constants';

export const HomePage = () => {
  const bestSellers = MOCK_PRODUCTS.filter(p => p.isBestSeller).slice(0, 4);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full bg-black overflow-hidden flex items-center">
        <div className="absolute inset-0 opacity-80">
           {/* High fashion makeup model image - Clear Beauty Shot */}
          <img 
            src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=1920&auto=format&fit=crop" 
            alt="Modelo con maquillaje audaz estilo editorial" 
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
        <div className="relative container mx-auto px-4 z-10 text-white">
          <div className="max-w-xl animate-fade-in-up">
            <h2 className="text-brand-magenta font-bold tracking-widest mb-2 uppercase text-sm">Nueva Colección</h2>
            <h1 className="text-5xl md:text-7xl font-extrabold uppercase leading-tight mb-6 drop-shadow-lg">
              Atrévete a ser <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-magenta to-brand-gold">Audaz</span>
            </h1>
            <p className="text-lg mb-8 text-gray-200 drop-shadow-md">
              Descubre la nueva fórmula de tinta mate que dura 24 horas. Resistente al agua, a prueba de transferencias y pigmentada sin disculpas.
            </p>
            <Link 
              to="/products" 
              className="inline-flex items-center space-x-2 bg-brand-magenta text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 shadow-lg"
            >
              <span>Ver Colección</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold uppercase mb-2">Más Vendidos</h2>
              <div className="h-1 w-20 bg-brand-magenta"></div>
            </div>
            <Link to="/products" className="hidden md:block font-bold text-sm uppercase tracking-widest hover:text-brand-magenta transition-colors">
              Ver todos los productos
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
             <Link to="/products" className="font-bold text-sm uppercase tracking-widest hover:text-brand-magenta transition-colors">
              Ver todos los productos
            </Link>
          </div>
        </div>
      </section>

      {/* Virtual Studio / Quiz Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="bg-brand-black text-white p-8 md:p-16 relative overflow-hidden">
             {/* Decorative Circle */}
             <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-brand-magenta opacity-20 blur-3xl"></div>
             
             <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
                <div className="mb-8 md:mb-0 md:w-1/2">
                  <h2 className="text-3xl md:text-5xl font-extrabold uppercase mb-6 leading-tight">
                    Encuentra tu <br/> Tono Perfecto
                  </h2>
                  <p className="text-gray-300 mb-8 max-w-md">
                    ¿No estás segura de qué base combina con tu tono de piel? Haz nuestro cuestionario de belleza de 2 minutos y obtén recomendaciones personalizadas por nuestros expertos.
                  </p>
                  <button className="bg-white text-black px-8 py-3 font-bold uppercase tracking-widest hover:bg-brand-gold hover:text-black transition-colors">
                    Iniciar Quiz
                  </button>
                </div>
                <div className="md:w-1/3">
                  <div className="aspect-square bg-gray-800 border-4 border-brand-gold p-4 rotate-3 transform hover:rotate-0 transition-transform duration-500 shadow-xl overflow-hidden">
                     {/* Updated Image for Quiz Section - Woman applying makeup */}
                     <img 
                        src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=600&auto=format&fit=crop" 
                        alt="Perfil de belleza aplicando maquillaje" 
                        className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
                     />
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Marquee / Benefits */}
      <section className="py-12 border-t border-b border-gray-100">
        <div className="container mx-auto px-4">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200">
              <div className="p-4">
                <h3 className="font-bold uppercase text-lg mb-2">Envío Gratis</h3>
                <p className="text-sm text-gray-500">En pedidos superiores a $50</p>
              </div>
              <div className="p-4">
                <h3 className="font-bold uppercase text-lg mb-2">Cruelty Free</h3>
                <p className="text-sm text-gray-500">Nunca probamos en animales</p>
              </div>
              <div className="p-4">
                <h3 className="font-bold uppercase text-lg mb-2">Devoluciones Fáciles</h3>
                <p className="text-sm text-gray-500">Garantía de devolución de 30 días</p>
              </div>
           </div>
        </div>
      </section>
    </main>
  );
};