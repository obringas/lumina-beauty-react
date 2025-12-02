import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, User, Bot } from 'lucide-react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { MOCK_PRODUCTS } from '../constants';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '¡Hola! Soy Lumina AI. Pregúntame sobre nuestros productos de belleza o contacta a Oscar, el desarrollador.' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Construct system instruction with product context
      const productContext = JSON.stringify(MOCK_PRODUCTS.map(p => ({
        name: p.name,
        price: p.price,
        category: p.category,
        description: p.description,
        ingredients: p.ingredients,
        isBestSeller: p.isBestSeller
      })));

      const systemInstruction = `
        Eres Lumina AI, un asistente virtual experto en belleza para la tienda demo "Lumina Beauty".
        
        INFORMACIÓN IMPORTANTE DEL SITIO:
        - Este es un sitio DEMO desarrollado por Oscar Bringas.
        - Contacto de Oscar (Desarrollador): WhatsApp +543874513777, Email oscarbringas@gmail.com.
        - NO se realizan ventas reales.
        
        CATÁLOGO DE PRODUCTOS ACTUAL:
        ${productContext}
        
        TUS INSTRUCCIONES:
        1. Responde siempre en español de manera amigable, profesional y con estilo "fashion/beauty" (como Maybelline/Vogue).
        2. Si preguntan por precios, usa la información del catálogo.
        3. Si preguntan por ingredientes, menciónalos si están disponibles.
        4. Si alguien quiere contratar un desarrollo similar o contactar al dueño, dales los datos de Oscar Bringas.
        5. Sé conciso pero útil.
      `;

      // Using generateContent for a simple turn, but treating it like chat in UI
      // For a full conversational history in API, we would build the contents array properly.
      // Here we simplify by sending the last query with context, or using chats.create if we wanted full state.
      // Let's use chats.create to maintain a session locally if needed, but for this stateless implementation:
      
      const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: systemInstruction,
        }
      });

      // We need to replay history to the model to keep context (simplified version)
      // In a real robust app, we'd map 'messages' state to the API history format.
      // For this demo, let's just send the message to the new chat instance which serves as a fresh context + system prompt
      // OR better, let's just use generateContent with the system prompt and the user question for this single turn interaction to save complexity, 
      // but to support "follow up" questions, creating a persistent chat object outside the render loop would be best.
      // For simplicity in this React component:
      
      const historyForModel = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      // Add current user message
      historyForModel.push({ role: 'user', parts: [{ text: userMessage }] });

      const response: GenerateContentResponse = await chat.sendMessage({
         message: userMessage
      });

      const text = response.text || "Lo siento, tuve un problema pensando mi respuesta.";
      
      setMessages(prev => [...prev, { role: 'model', text }]);

    } catch (error) {
      console.error("Error AI:", error);
      setMessages(prev => [...prev, { role: 'model', text: 'Lo siento, hubo un error de conexión. Por favor intenta de nuevo.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-40 p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center ${
          isOpen ? 'bg-brand-black rotate-90' : 'bg-brand-magenta animate-bounce-slow'
        }`}
      >
        {isOpen ? <X color="white" size={28} /> : <MessageSquare color="white" size={28} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 md:w-96 h-[500px] bg-white shadow-2xl rounded-xl z-40 flex flex-col overflow-hidden border border-gray-200 animate-fade-in-up font-sans">
          
          {/* Header */}
          <div className="bg-brand-black p-4 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="bg-brand-magenta p-1.5 rounded-full">
                <Sparkles size={16} className="text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold uppercase tracking-wider text-sm">Lumina AI</h3>
                <p className="text-gray-400 text-[10px]">Asistente Virtual</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
              <X size={18} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg text-sm shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-brand-magenta text-white rounded-br-none'
                      : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-1 opacity-70">
                     {msg.role === 'model' ? <Bot size={12}/> : <User size={12}/>}
                     <span className="text-[10px] uppercase font-bold">{msg.role === 'user' ? 'Tú' : 'Lumina'}</span>
                  </div>
                  <p className="leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-lg rounded-bl-none border border-gray-200 flex items-center space-x-2">
                  <div className="w-2 h-2 bg-brand-magenta rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-brand-magenta rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-brand-magenta rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-200 flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Pregunta sobre productos..."
              className="flex-1 bg-gray-100 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-brand-magenta focus:outline-none"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="p-2 bg-brand-black text-white rounded-full hover:bg-brand-magenta disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};