// Mock food data for OrderOops

export interface AddOn {
  id: string;
  name: string;
  price: number;
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  spicyLevel?: string;
  imageUrl?: string;
  restaurantName: string;
  addOns: AddOn[];
  rating?: number;
  deliveryTime?: string;
  isVeg: boolean;
}

export const categories = [
  'Pizza',
  'Burger',
  'Desserts',
  'Drinks',
  'Indian',
  'Chinese',
  'Italian',
  'Mexican',
];

export const foodItems: FoodItem[] = [
  // Pizza
  { 
    id: '1', 
    name: 'Margherita Pizza', 
    description: 'Classic cheese pizza with fresh basil and mozzarella', 
    price: 299, 
    category: 'Pizza', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Pizza Paradise',
    rating: 4.5,
    deliveryTime: '25-30 min',
    isVeg: true,
    addOns: [
      { id: 'addon-1-1', name: 'Extra Cheese', price: 50 },
      { id: 'addon-1-2', name: 'Olives', price: 40 },
      { id: 'addon-1-3', name: 'Mushrooms', price: 45 },
      { id: 'addon-1-4', name: 'Coke', price: 60 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1573821663912-6df460f9c684?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJnaGVyaXRhJTIwcGl6emElMjBjaGVlc2V8ZW58MXx8fHwxNzczMzM0MTI1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '2', 
    name: 'Pepperoni Pizza', 
    description: 'Loaded with premium pepperoni slices', 
    price: 399, 
    category: 'Pizza', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Pizza Paradise',
    rating: 4.7,
    deliveryTime: '25-30 min',
    isVeg: false,
    addOns: [
      { id: 'addon-2-1', name: 'Extra Cheese', price: 50 },
      { id: 'addon-2-2', name: 'Jalapenos', price: 35 },
      { id: 'addon-2-3', name: 'Extra Pepperoni', price: 80 },
      { id: 'addon-2-4', name: 'Garlic Bread', price: 70 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1771764737330-fcec33cd67fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXBwZXJvbmklMjBwaXp6YSUyMHNsaWNlc3xlbnwxfHx8fDE3NzMyNTk1MDR8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '3', 
    name: 'Spicy Paneer Pizza', 
    description: 'Indian style paneer pizza with spicy sauce', 
    price: 449, 
    category: 'Pizza', 
    spicyLevel: 'Very Spicy',
    restaurantName: 'Desi Pizza House',
    rating: 4.6,
    deliveryTime: '30-35 min',
    isVeg: true,
    addOns: [
      { id: 'addon-3-1', name: 'Extra Paneer', price: 60 },
      { id: 'addon-3-2', name: 'Green Chillies', price: 20 },
      { id: 'addon-3-3', name: 'Onions', price: 25 },
      { id: 'addon-3-4', name: 'Masala Coke', price: 65 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1665033628673-7de125eb6b12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGljeSUyMHBhbmVlciUyMHBpenphJTIwaW5kaWFufGVufDF8fHx8MTc3MzMzNDEyNnww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '4', 
    name: 'BBQ Chicken Pizza', 
    description: 'Smoky BBQ chicken with bell peppers', 
    price: 479, 
    category: 'Pizza', 
    spicyLevel: 'Spicy',
    restaurantName: 'Pizza Paradise',
    rating: 4.8,
    deliveryTime: '25-30 min',
    isVeg: false,
    addOns: [
      { id: 'addon-4-1', name: 'Extra Chicken', price: 90 },
      { id: 'addon-4-2', name: 'Cheese Burst', price: 80 },
      { id: 'addon-4-3', name: 'BBQ Sauce', price: 30 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1080&q=80'
  },
  
  // Burgers
  { 
    id: '5', 
    name: 'Classic Burger', 
    description: 'Juicy beef patty with fresh lettuce and tomato', 
    price: 199, 
    category: 'Burger', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Burger King Station',
    rating: 4.3,
    deliveryTime: '20-25 min',
    isVeg: false,
    addOns: [
      { id: 'addon-5-1', name: 'Extra Patty', price: 70 },
      { id: 'addon-5-2', name: 'Cheese Slice', price: 40 },
      { id: 'addon-5-3', name: 'Bacon', price: 60 },
      { id: 'addon-5-4', name: 'Fries', price: 80 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1678110707493-8d05425137ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwYmVlZiUyMGJ1cmdlcnxlbnwxfHx8fDE3NzMzMzQxMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '6', 
    name: 'Spicy Chicken Burger', 
    description: 'Hot and crispy chicken with spicy mayo', 
    price: 249, 
    category: 'Burger', 
    spicyLevel: 'Spicy',
    restaurantName: 'Burger King Station',
    rating: 4.5,
    deliveryTime: '20-25 min',
    isVeg: false,
    addOns: [
      { id: 'addon-6-1', name: 'Extra Chicken', price: 80 },
      { id: 'addon-6-2', name: 'Jalapenos', price: 35 },
      { id: 'addon-6-3', name: 'Onion Rings', price: 60 },
      { id: 'addon-6-4', name: 'Pepsi', price: 60 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1648580852350-3098af89f110?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGljeSUyMGNoaWNrZW4lMjBidXJnZXIlMjBjcmlzcHl8ZW58MXx8fHwxNzczMzM0MTI3fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '7', 
    name: 'Veggie Burger', 
    description: 'Healthy vegetable patty with fresh greens', 
    price: 179, 
    category: 'Burger', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Green Bites Cafe',
    rating: 4.2,
    deliveryTime: '18-22 min',
    isVeg: true,
    addOns: [
      { id: 'addon-7-1', name: 'Extra Patty', price: 50 },
      { id: 'addon-7-2', name: 'Avocado', price: 70 },
      { id: 'addon-7-3', name: 'Sweet Potato Fries', price: 90 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1546441471-c81f0586d0a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdnaWUlMjBidXJnZXIlMjB2ZWdldGFyaWFufGVufDF8fHx8MTc3MzI1MzYzMXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '8', 
    name: 'Double Cheese Burger', 
    description: 'Two beef patties loaded with cheese', 
    price: 329, 
    category: 'Burger', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Burger King Station',
    rating: 4.7,
    deliveryTime: '20-25 min',
    isVeg: false,
    addOns: [
      { id: 'addon-8-1', name: 'Extra Cheese', price: 40 },
      { id: 'addon-8-2', name: 'Bacon', price: 60 },
      { id: 'addon-8-3', name: 'Large Fries', price: 100 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=1080&q=80'
  },
  
  // Desserts
  { 
    id: '9', 
    name: 'Chocolate Cake', 
    description: 'Rich and moist chocolate cake with ganache', 
    price: 149, 
    category: 'Desserts', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Sweet Delights Bakery',
    rating: 4.8,
    deliveryTime: '15-20 min',
    isVeg: true,
    addOns: [
      { id: 'addon-9-1', name: 'Ice Cream Scoop', price: 50 },
      { id: 'addon-9-2', name: 'Extra Frosting', price: 30 },
      { id: 'addon-9-3', name: 'Chocolate Sauce', price: 25 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1772196229845-9addc8cccdee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlJTIwcmljaHxlbnwxfHx8fDE3NzMzMzQxMjh8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '10', 
    name: 'Ice Cream', 
    description: 'Creamy vanilla ice cream with toppings', 
    price: 99, 
    category: 'Desserts', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Sweet Delights Bakery',
    rating: 4.6,
    deliveryTime: '10-15 min',
    isVeg: true,
    addOns: [
      { id: 'addon-10-1', name: 'Chocolate Chips', price: 30 },
      { id: 'addon-10-2', name: 'Sprinkles', price: 20 },
      { id: 'addon-10-3', name: 'Whipped Cream', price: 25 },
      { id: 'addon-10-4', name: 'Cherry on Top', price: 15 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1707553851664-5985b32734c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YW5pbGxhJTIwaWNlJTIwY3JlYW0lMjBzY29vcHxlbnwxfHx8fDE3NzMyOTQ1MjB8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '11', 
    name: 'Cheesecake', 
    description: 'New York style creamy cheesecake', 
    price: 179, 
    category: 'Desserts', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Sweet Delights Bakery',
    rating: 4.9,
    deliveryTime: '15-20 min',
    isVeg: true,
    addOns: [
      { id: 'addon-11-1', name: 'Strawberry Topping', price: 40 },
      { id: 'addon-11-2', name: 'Blueberry Topping', price: 40 },
      { id: 'addon-11-3', name: 'Caramel Drizzle', price: 35 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1759303380841-55c09244fd2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhbXklMjBjaGVlc2VjYWtlJTIwc2xpY2V8ZW58MXx8fHwxNzczMzM0MTI4fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '12', 
    name: 'Brownie Sundae', 
    description: 'Warm brownie with vanilla ice cream', 
    price: 159, 
    category: 'Desserts', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Sweet Delights Bakery',
    rating: 4.7,
    deliveryTime: '15-20 min',
    isVeg: true,
    addOns: [
      { id: 'addon-12-1', name: 'Extra Ice Cream', price: 50 },
      { id: 'addon-12-2', name: 'Hot Fudge', price: 35 },
      { id: 'addon-12-3', name: 'Nuts', price: 30 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=1080&q=80'
  },
  
  // Drinks
  { 
    id: '13', 
    name: 'Fresh Lemon Juice', 
    description: 'Freshly squeezed lemon with mint', 
    price: 79, 
    category: 'Drinks', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Juice Junction',
    rating: 4.4,
    deliveryTime: '10-12 min',
    isVeg: true,
    addOns: [
      { id: 'addon-13-1', name: 'Extra Lemon', price: 15 },
      { id: 'addon-13-2', name: 'Mint Leaves', price: 10 },
      { id: 'addon-13-3', name: 'Ice Cubes', price: 5 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGxlbW9uJTIwanVpY2UlMjBnbGFzc3xlbnwxfHx8fDE3NzMzMzQxMjl8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '14', 
    name: 'Cold Cola', 
    description: 'Chilled cola with ice', 
    price: 59, 
    category: 'Drinks', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Beverage Bar',
    rating: 4.2,
    deliveryTime: '8-10 min',
    isVeg: true,
    addOns: [
      { id: 'addon-14-1', name: 'Large Size', price: 20 },
      { id: 'addon-14-2', name: 'Lemon Slice', price: 10 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1641311304269-1000f9dcbdb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xkJTIwY29sYSUyMGRyaW5rJTIwZ2xhc3N8ZW58MXx8fHwxNzczMzM0MTMwfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '15', 
    name: 'Masala Chai', 
    description: 'Hot spiced Indian tea', 
    price: 49, 
    category: 'Drinks', 
    spicyLevel: 'Spicy',
    restaurantName: 'Chai Point',
    rating: 4.7,
    deliveryTime: '12-15 min',
    isVeg: true,
    addOns: [
      { id: 'addon-15-1', name: 'Extra Ginger', price: 10 },
      { id: 'addon-15-2', name: 'Biscuits', price: 25 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1740107238450-d31453eec31e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGljeSUyMGNoYWklMjB0ZWElMjBob3R8ZW58MXx8fHwxNzczMzM0MTMwfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: '16', 
    name: 'Mango Smoothie', 
    description: 'Thick and creamy mango smoothie', 
    price: 129, 
    category: 'Drinks', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Juice Junction',
    rating: 4.8,
    deliveryTime: '10-12 min',
    isVeg: true,
    addOns: [
      { id: 'addon-16-1', name: 'Protein Powder', price: 50 },
      { id: 'addon-16-2', name: 'Chia Seeds', price: 30 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=1080&q=80'
  },

  // Indian
  { 
    id: '17', 
    name: 'Butter Chicken', 
    description: 'Creamy tomato-based chicken curry with rice', 
    price: 349, 
    category: 'Indian', 
    spicyLevel: 'Spicy',
    restaurantName: 'Spice Route',
    rating: 4.9,
    deliveryTime: '35-40 min',
    isVeg: false,
    addOns: [
      { id: 'addon-17-1', name: 'Extra Naan', price: 40 },
      { id: 'addon-17-2', name: 'Raita', price: 50 },
      { id: 'addon-17-3', name: 'Salad', price: 40 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=1080&q=80'
  },
  { 
    id: '18', 
    name: 'Paneer Tikka Masala', 
    description: 'Grilled cottage cheese in rich masala gravy', 
    price: 299, 
    category: 'Indian', 
    spicyLevel: 'Spicy',
    restaurantName: 'Spice Route',
    rating: 4.7,
    deliveryTime: '35-40 min',
    isVeg: true,
    addOns: [
      { id: 'addon-18-1', name: 'Butter Naan', price: 40 },
      { id: 'addon-18-2', name: 'Jeera Rice', price: 60 },
      { id: 'addon-18-3', name: 'Pickle', price: 20 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1080&q=80'
  },
  { 
    id: '19', 
    name: 'Biryani', 
    description: 'Aromatic basmati rice with spiced chicken', 
    price: 329, 
    category: 'Indian', 
    spicyLevel: 'Very Spicy',
    restaurantName: 'Biryani House',
    rating: 4.8,
    deliveryTime: '40-45 min',
    isVeg: false,
    addOns: [
      { id: 'addon-19-1', name: 'Raita', price: 50 },
      { id: 'addon-19-2', name: 'Boiled Egg', price: 25 },
      { id: 'addon-19-3', name: 'Extra Gravy', price: 40 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1080&q=80'
  },
  { 
    id: '20', 
    name: 'Dosa', 
    description: 'Crispy South Indian crepe with sambar and chutney', 
    price: 129, 
    category: 'Indian', 
    spicyLevel: 'Spicy',
    restaurantName: 'South Spice',
    rating: 4.6,
    deliveryTime: '25-30 min',
    isVeg: true,
    addOns: [
      { id: 'addon-20-1', name: 'Extra Chutney', price: 20 },
      { id: 'addon-20-2', name: 'Potato Masala', price: 30 },
      { id: 'addon-20-3', name: 'Idli (2pcs)', price: 50 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=1080&q=80'
  },

  // Chinese
  { 
    id: '21', 
    name: 'Hakka Noodles', 
    description: 'Stir-fried noodles with vegetables', 
    price: 189, 
    category: 'Chinese', 
    spicyLevel: 'Spicy',
    restaurantName: 'Wok & Roll',
    rating: 4.5,
    deliveryTime: '25-30 min',
    isVeg: true,
    addOns: [
      { id: 'addon-21-1', name: 'Extra Veggies', price: 40 },
      { id: 'addon-21-2', name: 'Schezwan Sauce', price: 25 },
      { id: 'addon-21-3', name: 'Spring Rolls', price: 80 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=1080&q=80'
  },
  { 
    id: '22', 
    name: 'Manchurian', 
    description: 'Crispy vegetable balls in tangy sauce', 
    price: 219, 
    category: 'Chinese', 
    spicyLevel: 'Spicy',
    restaurantName: 'Wok & Roll',
    rating: 4.6,
    deliveryTime: '25-30 min',
    isVeg: true,
    addOns: [
      { id: 'addon-22-1', name: 'Fried Rice', price: 90 },
      { id: 'addon-22-2', name: 'Extra Sauce', price: 30 },
    ],
    imageUrl: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/gobi-manchurian-cauliflower-manchurian.jpg'
  },
  { 
    id: '23', 
    name: 'Fried Rice', 
    description: 'Classic fried rice with egg and vegetables', 
    price: 179, 
    category: 'Chinese', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Dragon Wok',
    rating: 4.4,
    deliveryTime: '20-25 min',
    isVeg: false,
    addOns: [
      { id: 'addon-23-1', name: 'Chicken Add-on', price: 60 },
      { id: 'addon-23-2', name: 'Egg Add-on', price: 30 },
      { id: 'addon-23-3', name: 'Soup', price: 70 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=1080&q=80'
  },
  { 
    id: '24', 
    name: 'Dim Sum', 
    description: 'Steamed dumplings with spicy dipping sauce', 
    price: 249, 
    category: 'Chinese', 
    spicyLevel: 'Spicy',
    restaurantName: 'Dragon Wok',
    rating: 4.8,
    deliveryTime: '30-35 min',
    isVeg: false,
    addOns: [
      { id: 'addon-24-1', name: 'Extra Sauce', price: 25 },
      { id: 'addon-24-2', name: 'Extra Dumplings (4pcs)', price: 100 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=1080&q=80'
  },

  // Italian
  { 
    id: '25', 
    name: 'Spaghetti Carbonara', 
    description: 'Creamy pasta with bacon and parmesan', 
    price: 329, 
    category: 'Italian', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Bella Italia',
    rating: 4.7,
    deliveryTime: '30-35 min',
    isVeg: false,
    addOns: [
      { id: 'addon-25-1', name: 'Garlic Bread', price: 70 },
      { id: 'addon-25-2', name: 'Extra Parmesan', price: 40 },
      { id: 'addon-25-3', name: 'Caesar Salad', price: 90 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=1080&q=80'
  },
  { 
    id: '26', 
    name: 'Lasagna', 
    description: 'Layered pasta with meat sauce and cheese', 
    price: 379, 
    category: 'Italian', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Bella Italia',
    rating: 4.9,
    deliveryTime: '35-40 min',
    isVeg: false,
    addOns: [
      { id: 'addon-26-1', name: 'Garlic Bread', price: 70 },
      { id: 'addon-26-2', name: 'Extra Cheese', price: 50 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1080&q=80'
  },
  { 
    id: '27', 
    name: 'Risotto', 
    description: 'Creamy arborio rice with mushrooms', 
    price: 359, 
    category: 'Italian', 
    spicyLevel: 'Not Spicy',
    restaurantName: 'Pasta Palace',
    rating: 4.6,
    deliveryTime: '30-35 min',
    isVeg: true,
    addOns: [
      { id: 'addon-27-1', name: 'Truffle Oil', price: 100 },
      { id: 'addon-27-2', name: 'Grilled Chicken', price: 90 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1476124369491-f4c7a7b5e935?w=1080&q=80'
  },

  // Mexican
  { 
    id: '28', 
    name: 'Chicken Tacos', 
    description: 'Three soft tacos with seasoned chicken and salsa', 
    price: 269, 
    category: 'Mexican', 
    spicyLevel: 'Spicy',
    restaurantName: 'Taco Fiesta',
    rating: 4.7,
    deliveryTime: '25-30 min',
    isVeg: false,
    addOns: [
      { id: 'addon-28-1', name: 'Extra Taco', price: 90 },
      { id: 'addon-28-2', name: 'Guacamole', price: 60 },
      { id: 'addon-28-3', name: 'Sour Cream', price: 40 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1080&q=80'
  },
  { 
    id: '29', 
    name: 'Burrito Bowl', 
    description: 'Rice bowl with beans, corn, and grilled chicken', 
    price: 299, 
    category: 'Mexican', 
    spicyLevel: 'Spicy',
    restaurantName: 'Taco Fiesta',
    rating: 4.8,
    deliveryTime: '25-30 min',
    isVeg: false,
    addOns: [
      { id: 'addon-29-1', name: 'Extra Chicken', price: 80 },
      { id: 'addon-29-2', name: 'Cheese', price: 50 },
      { id: 'addon-29-3', name: 'Nachos', price: 70 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=1080&q=80'
  },
  { 
    id: '30', 
    name: 'Quesadilla', 
    description: 'Grilled tortilla filled with cheese and vegetables', 
    price: 229, 
    category: 'Mexican', 
    spicyLevel: 'Spicy',
    restaurantName: 'Mexican Grill',
    rating: 4.5,
    deliveryTime: '20-25 min',
    isVeg: true,
    addOns: [
      { id: 'addon-30-1', name: 'Extra Cheese', price: 50 },
      { id: 'addon-30-2', name: 'Salsa', price: 30 },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=1080&q=80'
  },
];

export const restaurants = [
  'Pizza Paradise',
  'Desi Pizza House',
  'Burger King Station',
  'Green Bites Cafe',
  'Sweet Delights Bakery',
  'Juice Junction',
  'Beverage Bar',
  'Chai Point',
  'Spice Route',
  'Biryani House',
  'South Spice',
  'Wok & Roll',
  'Dragon Wok',
  'Bella Italia',
  'Pasta Palace',
  'Taco Fiesta',
  'Mexican Grill',
];
