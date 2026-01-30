import React from 'react';
import { ITEM_TYPES } from '../constants';

interface AvailableEquipmentProps {
  onRequest: (itemType: string) => void;
}

export const AvailableEquipment: React.FC<AvailableEquipmentProps> = ({ onRequest }) => {
  // Deterministic "mock" availability based on the string chars to keep it consistent without a backend
  const getAvailability = (type: string) => {
    return (type.length * 7) % 12 + 1; 
  };

  const getIcon = (type: string) => {
    if (type.includes('Macbook') || type.includes('Laptop')) {
      return (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      );
    }
    if (type.includes('iPad') || type.includes('Tablet') || type.includes('Wacom')) {
      return (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      );
    }
    if (type.includes('Camera')) {
      return (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    }
    if (type.includes('Projector')) {
      return (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      );
    }
    // Default / VR
    return (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    );
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center mb-6">
        <div>
           <h2 className="text-2xl font-bold text-gray-900">Equipment Catalog</h2>
           <p className="text-gray-500 text-sm mt-1">Select an item below to request a new loan.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ITEM_TYPES.map((type) => (
          <div key={type} className="group bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col hover:shadow-lg hover:border-blue-100 transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="h-14 w-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform duration-200">
                {getIcon(type)}
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Available
              </span>
            </div>
            
            <h3 className="text-lg font-bold text-gray-900 mb-1">{type}</h3>
            <p className="text-sm text-gray-500 mb-6">{getAvailability(type)} units currently in stock</p>
            
            <button 
              onClick={() => onRequest(type)}
              className="mt-auto w-full py-2.5 px-4 bg-white border-2 border-blue-600 text-blue-700 font-bold rounded-lg hover:bg-blue-600 hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              Request Item
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};