import React, { useEffect, useState } from 'react';
import { FoodItem } from '../types';
import { foodItemService } from '../services/foodItem.service';
import FoodItemCard from '../components/FoodItemCard';
import './Home.css';

const Home: React.FC = () => {
  const [foodItems, setFoodItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    loadFoodItems();
  }, []);

  const loadFoodItems = async () => {
    try {
      const items = await foodItemService.getAll();
      setFoodItems(items);
    } catch (err) {
      setError('Failed to load food items');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (item: FoodItem) => {
    alert(`Added ${item.name} to cart! (Cart functionality coming soon)`);
  };

  const filteredItems = foodItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return <div className="loading">Loading delicious food...</div>;
  }

  return (
    <div className="home-container">
      <div className="home-hero">
        <h1>Welcome to Cloud Kitchen</h1>
        <p>Order delicious food from local kitchens</p>
      </div>

      <div className="home-filters">
        <input
          type="text"
          placeholder="Search for food..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="category-select"
        >
          <option value="all">All Categories</option>
          <option value="appetizer">Appetizers</option>
          <option value="main_course">Main Course</option>
          <option value="dessert">Desserts</option>
          <option value="beverage">Beverages</option>
          <option value="snack">Snacks</option>
        </select>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="food-grid">
        {filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <FoodItemCard
              key={item.id}
              item={item}
              onAddToCart={handleAddToCart}
            />
          ))
        ) : (
          <div className="no-items">
            <p>No food items found. Try adjusting your filters!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
