import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Phone, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-black text-white pt-16 pb-8 border-t-4 border-brand-magenta">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold tracking-widest mb-6">LUMINA.</h3>
            <p className="text-gray-400 text-sm mb-6">
              Este sitio es una <strong>DEMO</strong> de portafolio creada por Oscar Bringas. No se realizan ventas reales.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-brand-magenta transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-brand-magenta transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-brand-magenta transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-brand-magenta transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          <div className="col-span-1">
            <h4 className="font-bold text-lg mb-4 uppercase tracking-wider">Contacto Desarrollador</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a 
                  href="https://wa.me/543874513777" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-brand-magenta flex items-center gap-2"
                >
                  <Phone size={16} />
                  <span>+54 387 451 3777</span>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:oscarbringas@gmail.com" 
                  className="hover:text-brand-magenta flex items-center gap-2"
                >
                  <Mail size={16} />
                  <span>oscarbringas@gmail.com</span>
                </a>
              </li>
              <li><span className="text-brand-gold text-xs uppercase font-bold">Disponible para proyectos</span></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-bold text-lg mb-4 uppercase tracking-wider">Sobre Lumina</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">Nuestra Historia</a></li>
              <li><a href="#" className="hover:text-white">Ingredientes</a></li>
              <li><a href="#" className="hover:text-white">Sostenibilidad</a></li>
              <li><a href="#" className="hover:text-white">Carreras</a></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-bold text-lg mb-4 uppercase tracking-wider">Mantente al día</h4>
            <p className="text-gray-400 text-sm mb-4">Regístrate para recibir novedades sobre desarrollo web y e-commerce.</p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Ingresa tu email" 
                className="bg-transparent border-b border-gray-500 py-2 focus:outline-none focus:border-brand-magenta text-white placeholder-gray-500"
              />
              <button className="bg-white text-black font-bold py-2 px-6 uppercase tracking-wider hover:bg-brand-magenta hover:text-white transition-colors duration-300 w-full sm:w-auto self-start">
                Suscribirse
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2024 Oscar Bringas. Demo Portfolio. Todos los derechos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Política de Privacidad</a>
            <a href="#" className="hover:text-white">Términos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};