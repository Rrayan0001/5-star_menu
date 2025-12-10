import React, { useState, useEffect } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { RestaurantConfig } from '../types';

interface WhatsAppFloatProps {
  config: RestaurantConfig;
}

const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({ config }) => {
  const [lastClickTime, setLastClickTime] = useState(0);

  const handleOrderClick = () => {
    // Basic rate limiting
    const now = Date.now();
    if (now - lastClickTime < 2000) return;
    setLastClickTime(now);

    const message = `Hi ${config.name}, I want to place an order from your menu.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 pb-safe-bottom z-40 bg-gradient-to-t from-white via-white to-transparent pt-8 pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto">
        <button
          onClick={handleOrderClick}
          className="w-full bg-whatsapp hover:bg-green-600 text-white font-bold py-3.5 px-6 rounded-full shadow-lg shadow-green-200 transform transition-all active:scale-95 flex items-center justify-center gap-2"
          aria-label="Order on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-current" />
          <span>Order on WhatsApp</span>
        </button>
      </div>
    </div>
  );
};

export default WhatsAppFloat;