import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { ArrowLeft, Star, ShoppingCart, Clock, ChefHat } from 'lucide-react';
import { Food } from '../components/FoodCard';
import { getFoods } from '../utils/mockData';

const FoodDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated, isAdmin } = useAuth();
  const [food, setFood] = useState<Food | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (id) {
      const foods = getFoods();
      const foundFood = foods.find(f => f.id === id);
      setFood(foundFood || null);
    }
  }, [id]);

  const handleAddToCart = () => {
    if (food && isAuthenticated && !isAdmin) {
      for (let i = 0; i < quantity; i++) {
        addToCart({
          id: food.id,
          name: food.name,
          price: food.price,
          image: food.image
        });
      }
      // Show success message or redirect
      navigate('/cart');
    }
  };

  if (!food) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Food item not found</h2>
          <button
            onClick={() => navigate('/')}
            className="text-orange-500 hover:text-orange-600 transition-colors duration-200"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-600 hover:text-orange-500 transition-colors duration-200 mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Menu</span>
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img
                src={food.image}
                alt={food.name}
                className="w-full h-96 md:h-full object-cover"
              />
            </div>
            
            <div className="md:w-1/2 p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">{food.name}</h1>
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-gray-700">{food.rating}</span>
                    </div>
                    <span className="text-gray-400">•</span>
                    <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {food.category}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-gray-800 mb-1">
                    ${food.price}
                  </div>
                </div>
              </div>

              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {food.description}
              </p>

              <div className="flex items-center space-x-4 mb-8 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>15-20 min</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ChefHat className="w-4 h-4" />
                  <span>Fresh & Hot</span>
                </div>
              </div>

              {isAuthenticated && !isAdmin && (
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <span className="text-lg font-semibold text-gray-800">Quantity:</span>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-200"
                      >
                        -
                      </button>
                      <span className="text-xl font-semibold text-gray-800 min-w-[2rem] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-200"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-600">Total Price</div>
                      <div className="text-2xl font-bold text-gray-800">
                        ${(food.price * quantity).toFixed(2)}
                      </div>
                    </div>
                    
                    <button
                      onClick={handleAddToCart}
                      className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-xl font-semibold flex items-center space-x-2 hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:scale-105 shadow-lg"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              )}

              {!isAuthenticated && (
                <div className="bg-gray-50 p-6 rounded-xl text-center">
                  <p className="text-gray-600 mb-4">Please log in to add items to cart</p>
                  <button
                    onClick={() => navigate('/login')}
                    className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200"
                  >
                    Log In
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetail;