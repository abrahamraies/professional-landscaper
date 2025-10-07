import { MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';

const WhatsAppFloat = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const phoneNumber = '+61412345678'; // Replace with actual number
  const whatsappNumber = '61412345678'; // WhatsApp format (without +)

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className={`transition-all duration-300 ${isExpanded ? 'mb-4' : 'mb-0'}`}>
        {isExpanded && (
          <div className="bg-white rounded-lg shadow-lg p-4 mb-4 w-64 border animate-fade-in">
            <h3 className="font-semibold text-gray-800 mb-3">Get in Touch!</h3>
            <div className="space-y-2">
              <a
                href={`https://wa.me/${whatsappNumber}?text=Hi! I'm interested in your landscaping services.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-green-50 transition-colors group"
              >
                <div className="bg-green-500 p-2 rounded-full">
                  <MessageCircle className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm text-gray-700 group-hover:text-green-600">WhatsApp Us</span>
              </a>
              
              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-blue-50 transition-colors group"
              >
                <div className="bg-blue-500 p-2 rounded-full">
                  <Phone className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm text-gray-700 group-hover:text-blue-600">Call Now</span>
              </a>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform ${
          isExpanded ? 'rotate-45' : 'hover:scale-110'
        }`}
        aria-label="Contact options"
      >
        {isExpanded ? <Phone className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
};

export default WhatsAppFloat;