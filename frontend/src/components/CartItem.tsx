import React from 'react';
import { useCart, CartItem as CartItemType } from '../contexts/CartContext';
import { Minus, Plus, X } from 'lucide-react';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-center space-x-4">
        {/* Product Image */}
        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-16 object-cover rounded-lg"
        />

        {/* Product Name & Price */}
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800">{item.name}</h3>
          <p className="text-lg font-bold text-[#722F37]">
            ₹{item.price.toLocaleString('en-IN')}
          </p>
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="p-1 rounded-full bg-[#f7e9ec] hover:bg-[#eacfd4] transition-colors duration-200"
          >
            <Minus className="w-4 h-4 text-[#722F37]" />
          </button>

          <span className="font-semibold text-gray-800 min-w-[2rem] text-center">
            {item.quantity}
          </span>

          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="p-1 rounded-full bg-[#f7e9ec] hover:bg-[#eacfd4] transition-colors duration-200"
          >
            <Plus className="w-4 h-4 text-[#722F37]" />
          </button>
        </div>

        {/* Total Price */}
        <div className="text-right">
          <p className="font-bold text-[#722F37]">
            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
          </p>
        </div>

        {/* Remove Button */}
        <button
          onClick={() => removeFromCart(item.id)}
          className="p-1 rounded-full text-[#722F37] transition-colors duration-200"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
