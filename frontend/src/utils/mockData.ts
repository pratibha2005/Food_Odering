import { Food } from '../components/FoodCard';

export const mockFoods: Food[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    price: 14.99,
    image: 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Pizza',
    description: 'Fresh mozzarella, tomato sauce, and basil on a crispy crust',
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Chicken Burger',
    price: 12.99,
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Burgers',
    description: 'Grilled chicken breast with lettuce, tomato, and special sauce',
    rating: 4.6,
  },
  {
    id: '3',
    name: 'Caesar Salad',
    price: 9.99,
    image: 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Salads',
    description: 'Crisp romaine lettuce with parmesan cheese and croutons',
    rating: 4.4,
  },
  {
    id: '4',
    name: 'Spaghetti Carbonara',
    price: 16.99,
    image: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Pasta',
    description: 'Creamy pasta with bacon, eggs, and parmesan cheese',
    rating: 4.7,
  },
  {
    id: '5',
    name: 'Fish Tacos',
    price: 13.99,
    image: 'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Mexican',
    description: 'Grilled fish with cabbage slaw and chipotle mayo in corn tortillas',
    rating: 4.5,
  },
  {
    id: '6',
    name: 'Chocolate Brownie',
    price: 7.99,
    image: 'https://images.pexels.com/photos/45202/brownie-dessert-cake-sweet-45202.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Desserts',
    description: 'Rich chocolate brownie served with vanilla ice cream',
    rating: 4.9,
  },
  {
    id: '7',
    name: 'BBQ Ribs',
    price: 22.99,
    image: 'https://images.pexels.com/photos/323682/pexels-photo-323682.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'BBQ',
    description: 'Tender pork ribs with homemade BBQ sauce',
    rating: 4.8,
  },
  {
    id: '8',
    name: 'Veggie Wrap',
    price: 10.99,
    image: 'https://images.pexels.com/photos/1095550/pexels-photo-1095550.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Healthy',
    description: 'Fresh vegetables with hummus in a spinach tortilla',
    rating: 4.3,
  },
];

export const initializeFoods = () => {
  const existingFoods = localStorage.getItem('foods');
  if (!existingFoods) {
    localStorage.setItem('foods', JSON.stringify(mockFoods));
  }
};

export const getFoods = (): Food[] => {
  const foods = localStorage.getItem('foods');
  return foods ? JSON.parse(foods) : mockFoods;
};

export const addFood = (food: Omit<Food, 'id'>) => {
  const foods = getFoods();
  const newFood = {
    ...food,
    id: Date.now().toString(),
  };
  foods.push(newFood);
  localStorage.setItem('foods', JSON.stringify(foods));
  return newFood;
};

export const updateFood = (id: string, updatedFood: Partial<Food>) => {
  const foods = getFoods();
  const index = foods.findIndex(food => food.id === id);
  if (index !== -1) {
    foods[index] = { ...foods[index], ...updatedFood };
    localStorage.setItem('foods', JSON.stringify(foods));
    return foods[index];
  }
  return null;
};

export const deleteFood = (id: string) => {
  const foods = getFoods();
  const filteredFoods = foods.filter(food => food.id !== id);
  localStorage.setItem('foods', JSON.stringify(filteredFoods));
};

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered';
  createdAt: string;
}

export const getOrders = (): Order[] => {
  const orders = localStorage.getItem('orders');
  return orders ? JSON.parse(orders) : [];
};

export const addOrder = (order: Omit<Order, 'id' | 'createdAt'>) => {
  const orders = getOrders();
  const newOrder = {
    ...order,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  orders.push(newOrder);
  localStorage.setItem('orders', JSON.stringify(orders));
  return newOrder;
};

export const updateOrderStatus = (orderId: string, status: Order['status']) => {
  const orders = getOrders();
  const index = orders.findIndex(order => order.id === orderId);
  if (index !== -1) {
    orders[index].status = status;
    localStorage.setItem('orders', JSON.stringify(orders));
    return orders[index];
  }
  return null;
};