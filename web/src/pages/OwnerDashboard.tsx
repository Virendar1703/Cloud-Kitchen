import React, { useEffect, useState } from 'react';
import { kitchenService } from '../services/kitchen.service';
import { foodItemService } from '../services/foodItem.service';
import { Kitchen, FoodItem } from '../types';
import './OwnerDashboard.css';

const OwnerDashboard: React.FC = () => {
  const [kitchens, setKitchens] = useState<Kitchen[]>([]);
  const [selectedKitchen, setSelectedKitchen] = useState<string | null>(null);
  const [foodItems, setFoodItems] = useState<FoodItem[]>([]);
  const [showKitchenForm, setShowKitchenForm] = useState(false);
  const [showFoodForm, setShowFoodForm] = useState(false);
  const [kitchenForm, setKitchenForm] = useState({ name: '', description: '', address: '', phone: '', email: '' });
  const [foodForm, setFoodForm] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    category: 'main_course',
    isVegetarian: false,
    preparationTime: '',
  });

  useEffect(() => {
    loadKitchens();
  }, []);

  useEffect(() => {
    if (selectedKitchen) {
      loadFoodItems(selectedKitchen);
    }
  }, [selectedKitchen]);

  const loadKitchens = async () => {
    try {
      const data = await kitchenService.getMyKitchens();
      setKitchens(data);
      if (data.length > 0 && !selectedKitchen) {
        setSelectedKitchen(data[0].id);
      }
    } catch (error) {
      console.error('Failed to load kitchens:', error);
    }
  };

  const loadFoodItems = async (kitchenId: string) => {
    try {
      const data = await foodItemService.getByKitchen(kitchenId);
      setFoodItems(data);
    } catch (error) {
      console.error('Failed to load food items:', error);
    }
  };

  const handleCreateKitchen = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await kitchenService.create(kitchenForm);
      setShowKitchenForm(false);
      setKitchenForm({ name: '', description: '', address: '', phone: '', email: '' });
      await loadKitchens();
      alert('Kitchen created successfully!');
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to create kitchen');
    }
  };

  const handleCreateFoodItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedKitchen) return;

    try {
      await foodItemService.create({
        ...foodForm,
        kitchenId: selectedKitchen,
        price: parseFloat(foodForm.price),
        quantity: parseInt(foodForm.quantity),
        preparationTime: parseInt(foodForm.preparationTime),
      } as any);
      setShowFoodForm(false);
      setFoodForm({
        name: '',
        description: '',
        price: '',
        quantity: '',
        category: 'main_course',
        isVegetarian: false,
        preparationTime: '',
      });
      await loadFoodItems(selectedKitchen);
      alert('Food item created successfully!');
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to create food item');
    }
  };

  const handleImageUpload = async (foodItemId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      await foodItemService.uploadImage(foodItemId, file);
      if (selectedKitchen) {
        await loadFoodItems(selectedKitchen);
      }
      alert('Image uploaded successfully!');
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to upload image');
    }
  };

  const handleDeleteFoodItem = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      await foodItemService.delete(id);
      if (selectedKitchen) {
        await loadFoodItems(selectedKitchen);
      }
      alert('Food item deleted successfully!');
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to delete food item');
    }
  };

  return (
    <div className="owner-dashboard">
      <h1>Kitchen Owner Dashboard</h1>

      <div className="dashboard-section">
        <div className="section-header">
          <h2>My Kitchens</h2>
          <button onClick={() => setShowKitchenForm(!showKitchenForm)} className="btn-primary">
            {showKitchenForm ? 'Cancel' : 'Add Kitchen'}
          </button>
        </div>

        {showKitchenForm && (
          <form onSubmit={handleCreateKitchen} className="form-card">
            <input
              type="text"
              placeholder="Kitchen Name"
              value={kitchenForm.name}
              onChange={(e) => setKitchenForm({ ...kitchenForm, name: e.target.value })}
              required
              className="form-input"
            />
            <textarea
              placeholder="Description"
              value={kitchenForm.description}
              onChange={(e) => setKitchenForm({ ...kitchenForm, description: e.target.value })}
              className="form-input"
            />
            <input
              type="text"
              placeholder="Address"
              value={kitchenForm.address}
              onChange={(e) => setKitchenForm({ ...kitchenForm, address: e.target.value })}
              className="form-input"
            />
            <input
              type="tel"
              placeholder="Phone"
              value={kitchenForm.phone}
              onChange={(e) => setKitchenForm({ ...kitchenForm, phone: e.target.value })}
              className="form-input"
            />
            <input
              type="email"
              placeholder="Email"
              value={kitchenForm.email}
              onChange={(e) => setKitchenForm({ ...kitchenForm, email: e.target.value })}
              className="form-input"
            />
            <button type="submit" className="btn-primary">Create Kitchen</button>
          </form>
        )}

        <div className="kitchens-list">
          {kitchens.map(kitchen => (
            <div
              key={kitchen.id}
              className={`kitchen-card ${selectedKitchen === kitchen.id ? 'selected' : ''}`}
              onClick={() => setSelectedKitchen(kitchen.id)}
            >
              <h3>{kitchen.name}</h3>
              <p>{kitchen.description}</p>
            </div>
          ))}
        </div>
      </div>

      {selectedKitchen && (
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Food Items</h2>
            <button onClick={() => setShowFoodForm(!showFoodForm)} className="btn-primary">
              {showFoodForm ? 'Cancel' : 'Add Food Item'}
            </button>
          </div>

          {showFoodForm && (
            <form onSubmit={handleCreateFoodItem} className="form-card">
              <input
                type="text"
                placeholder="Food Name"
                value={foodForm.name}
                onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })}
                required
                className="form-input"
              />
              <textarea
                placeholder="Description"
                value={foodForm.description}
                onChange={(e) => setFoodForm({ ...foodForm, description: e.target.value })}
                required
                className="form-input"
              />
              <input
                type="number"
                step="0.01"
                placeholder="Price"
                value={foodForm.price}
                onChange={(e) => setFoodForm({ ...foodForm, price: e.target.value })}
                required
                className="form-input"
              />
              <input
                type="number"
                placeholder="Quantity"
                value={foodForm.quantity}
                onChange={(e) => setFoodForm({ ...foodForm, quantity: e.target.value })}
                required
                className="form-input"
              />
              <select
                value={foodForm.category}
                onChange={(e) => setFoodForm({ ...foodForm, category: e.target.value })}
                className="form-input"
              >
                <option value="appetizer">Appetizer</option>
                <option value="main_course">Main Course</option>
                <option value="dessert">Dessert</option>
                <option value="beverage">Beverage</option>
                <option value="snack">Snack</option>
              </select>
              <input
                type="number"
                placeholder="Preparation Time (minutes)"
                value={foodForm.preparationTime}
                onChange={(e) => setFoodForm({ ...foodForm, preparationTime: e.target.value })}
                required
                className="form-input"
              />
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={foodForm.isVegetarian}
                  onChange={(e) => setFoodForm({ ...foodForm, isVegetarian: e.target.checked })}
                />
                Vegetarian
              </label>
              <button type="submit" className="btn-primary">Create Food Item</button>
            </form>
          )}

          <div className="food-items-grid">
            {foodItems.map(item => (
              <div key={item.id} className="food-item-card">
                {item.image ? (
                  <img src={`http://localhost:3000${item.image}`} alt={item.name} />
                ) : (
                  <div className="no-image">No Image</div>
                )}
                <div className="food-item-content">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <div className="food-item-details">
                    <span>${item.price}</span>
                    <span>Qty: {item.quantity}</span>
                  </div>
                  <div className="food-item-actions">
                    <label className="btn-secondary">
                      Upload Image
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(item.id, e)}
                        style={{ display: 'none' }}
                      />
                    </label>
                    <button
                      onClick={() => handleDeleteFoodItem(item.id)}
                      className="btn-danger"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default OwnerDashboard;
