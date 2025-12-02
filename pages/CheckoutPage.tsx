import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';

export const CheckoutPage = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
        setIsProcessing(false);
        clearCart();
        alert("¡Pedido realizado con éxito! (Esto es un prototipo)");
        navigate('/');
    }, 2000);
  };

  if (cart.length === 0) {
      return (
          <div className="min-h-[60vh] flex flex-col items-center justify-center">
              <h1 className="text-2xl font-bold uppercase mb-4">Tu bolsa está vacía</h1>
              <Link to="/products" className="text-brand-magenta font-bold underline">Ir a la tienda</Link>
          </div>
      )
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-extrabold uppercase mb-8 text-center">Finalizar Compra</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Forms */}
          <div className="lg:col-span-2 space-y-8">
             <form id="checkout-form" onSubmit={handleSubmit} className="space-y-8">
                {/* Shipping */}
                <div className="bg-white p-6 md:p-8 shadow-sm">
                    <h2 className="text-xl font-bold uppercase mb-6 border-b pb-2">Información de envío</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-xs font-bold uppercase">Nombre</label>
                            <input required type="text" className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold uppercase">Apellidos</label>
                            <input required type="text" className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black" />
                        </div>
                        <div className="space-y-1 md:col-span-2">
                            <label className="text-xs font-bold uppercase">Dirección</label>
                            <input required type="text" className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold uppercase">Ciudad</label>
                            <input required type="text" className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black" />
                        </div>
                        <div className="space-y-1">
                            <label className="text-xs font-bold uppercase">Código Postal</label>
                            <input required type="text" className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black" />
                        </div>
                    </div>
                </div>

                {/* Payment (Simulated) */}
                <div className="bg-white p-6 md:p-8 shadow-sm">
                    <h2 className="text-xl font-bold uppercase mb-6 border-b pb-2">Pago</h2>
                    <p className="text-sm text-gray-500 mb-4">
                        Esto es un prototipo. No se realiza ningún cobro real.
                        Punto de integración para Stripe/MercadoPago.
                    </p>
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-xs font-bold uppercase">Número de Tarjeta</label>
                            <input type="text" placeholder="0000 0000 0000 0000" className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase">Caducidad</label>
                                <input type="text" placeholder="MM/AA" className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold uppercase">CVC</label>
                                <input type="text" placeholder="123" className="w-full border border-gray-300 p-3 focus:outline-none focus:border-black" />
                            </div>
                        </div>
                    </div>
                </div>
             </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 md:p-8 shadow-sm sticky top-24">
                <h2 className="text-xl font-bold uppercase mb-6 border-b pb-2">Resumen</h2>
                
                <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                    {cart.map((item) => (
                        <div key={item.id} className="flex gap-4">
                            <div className="w-16 h-16 bg-gray-100 flex-shrink-0">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <h4 className="text-xs font-bold uppercase line-clamp-2">{item.name}</h4>
                                <p className="text-xs text-gray-500">Cant: {item.quantity}</p>
                                <p className="text-sm font-bold mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="border-t pt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-bold">${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Envío</span>
                        <span className="font-bold text-brand-magenta">Gratis</span>
                    </div>
                </div>

                <div className="border-t border-black mt-4 pt-4 flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                </div>

                <button 
                    type="submit" 
                    form="checkout-form"
                    disabled={isProcessing}
                    className="w-full bg-brand-black text-white py-4 mt-6 font-bold uppercase tracking-widest hover:bg-brand-magenta transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {isProcessing ? 'Procesando...' : 'Realizar Pedido'}
                </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};