import React from 'react';
import { FoodItem } from '../types';
import './FoodItemCard.css';

interface FoodItemCardProps {
  item: FoodItem;
  onAddToCart?: (item: FoodItem) => void;
}

const FoodItemCard: React.FC<FoodItemCardProps> = ({ item, onAddToCart }) => {
  const imageUrl = item.image
    ? `http://localhost:3000${item.image}`
    : 'https://via.placeholder.com/300x200?text=No+Image';

  return (
    <div className="food-card">
      <img src={imageUrl} alt={item.name} className="food-card-image" />
      <div className="food-card-content">
        <h3 className="food-card-title">{item.name}</h3>
        <p className="food-card-description">{item.description}</p>

        <div className="food-card-details">
          <span className="food-card-price">${item.price.toFixed(2)}</span>
          {item.isVegetarian && <span className="food-card-veg">🌱 Veg</span>}
        </div>

        <div className="food-card-meta">
          <span>⏱️ {item.preparationTime} min</span>
          <span>📦 {item.quantity} available</span>
        </div>

        {item.kitchen && (
          <p className="food-card-kitchen">
            <strong>Kitchen:</strong> {item.kitchen.name}
          </p>
        )}

        {onAddToCart && item.isAvailable && item.quantity > 0 && (
          <button
            className="food-card-button"
            onClick={() => onAddToCart(item)}
          >
            Add to Cart
          </button>
        )}

        {(!item.isAvailable || item.quantity === 0) && (
          <button className="food-card-button disabled" disabled>
            Out of Stock
          </button>
        )}
      </div>
    </div>
  );
};

export default FoodItemCard;
