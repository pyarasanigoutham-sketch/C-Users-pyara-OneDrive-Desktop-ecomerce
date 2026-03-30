import React from 'react';

const QuantitySelector = ({ quantity, stock, onUpdate }) => {
  const handleDecrement = () => {
    onUpdate(Math.max(1, quantity - 1));
  };

  const handleIncrement = () => {
    onUpdate(Math.min(stock, quantity + 1));
  };

  return (
    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-10 w-28 bg-white">
      <button 
        onClick={handleDecrement}
        className="px-3 hover:bg-gray-100 text-gray-600 transition-colors font-bold h-full border-r border-gray-200 disabled:opacity-50"
        disabled={quantity <= 1}
      >
        -
      </button>
      <div className="flex-1 text-center font-bold text-premium-dark text-sm">
        {quantity}
      </div>
      <button 
        onClick={handleIncrement}
        className="px-3 hover:bg-gray-100 text-gray-600 transition-colors font-bold h-full border-l border-gray-200 disabled:opacity-50"
        disabled={quantity >= stock}
      >
        +
      </button>
    </div>
  );
};

export default QuantitySelector;
