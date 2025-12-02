import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Navbar = () => {
  const { toggleCart, cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'INICIO', path: '/' },
    { name: 'PRODUCTOS', path: '/products' },
    { name: 'NOVEDADES', path: '/products?filter=new' },
    { name: 'CONSEJOS', path: '#' },
    { name: 'CONTACTO', path: '#' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-brand-black text-brand-white shadow-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-widest font-sans uppercase">
            Lumina
            <span className="text-brand-magenta">.</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-bold tracking-widest hover:text-brand-magenta transition-colors ${location.pathname === link.path ? 'text-brand-magenta border-b-2 border-brand-magenta' : ''}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="hidden sm:block hover:text-brand-magenta transition-colors">
              <Search size={22} />
            </button>
            <button 
              onClick={toggleCart} 
              className="relative hover:text-brand-magenta transition-colors group"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-magenta text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-brand-black">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-brand-black bg-opacity-95 pt-20 lg:hidden">
          <nav className="flex flex-col items-center space-y-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-xl font-bold tracking-widest text-white hover:text-brand-magenta"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
      
      {/* Spacer for fixed header */}
      <div className="h-16" />
    </>
  );
};