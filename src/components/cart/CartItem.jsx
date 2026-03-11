import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import QuantitySelector from './QuantitySelector';
import { formatCurrency } from '../../utils/formatCurrency';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const itemPrice = item.discount > 0 ? item.price - (item.price * (item.discount / 100)) : item.price;

  return (
    <div className="p-6 flex flex-col sm:grid sm:grid-cols-12 gap-4 sm:items-center hover:bg-gray-50/50 transition-colors">
      
      {/* Product Info */}
      <div className="col-span-6 flex items-center gap-4">
        <Link to={`/product/${item.id}`} className="w-24 h-24 shrink-0 bg-gray-50 rounded-xl border border-gray-100 p-2 mix-blend-multiply">
          <img src={item.images[0]} alt={item.title} className="w-full h-full object-contain" />
        </Link>
        <div className="flex flex-col">
          <span className="text-xs text-electric-orange font-bold uppercase tracking-wider mb-1">{item.category}</span>
          <Link to={`/product/${item.id}`} className="font-semibold text-gray-900 hover:text-electric-orange transition-colors line-clamp-2">
            {item.title}
          </Link>
          {item.discount > 0 ? (
             <div className="mt-1 flex items-center gap-2 sm:hidden">
               <span className="font-bold text-gray-900">{formatCurrency(itemPrice)}</span>
               <span className="text-sm text-gray-400 line-through">{formatCurrency(item.price)}</span>
             </div>
          ) : (
             <div className="mt-1 sm:hidden font-bold text-gray-900">{formatCurrency(itemPrice)}</div>
          )}
        </div>
      </div>

      {/* Quantity Selector */}
      <div className="col-span-3 flex justify-start sm:justify-center mt-4 sm:mt-0">
        <QuantitySelector 
          quantity={item.quantity} 
          stock={item.stock} 
          onUpdate={(newQty) => onUpdateQuantity(item.id, newQty)} 
        />
      </div>

      {/* Price Desktop */}
      <div className="col-span-2 text-right hidden sm:block">
         <span className="font-bold text-gray-900 block">{formatCurrency(itemPrice * item.quantity)}</span>
         {item.discount > 0 && <span className="text-xs text-green-600 font-medium">Saved {formatCurrency((item.price - itemPrice) * item.quantity)}</span>}
      </div>

      {/* Remove Action */}
      <div className="col-span-1 flex justify-end sm:justify-center absolute sm:relative top-6 right-6 sm:top-0 sm:right-0">
        <button 
          onClick={() => onRemove(item)}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
          aria-label="Remove item"
        >
          <Trash2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
