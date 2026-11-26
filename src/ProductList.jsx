import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalCartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
  const isAddedToCart = (plantName) => cartItems.some((item) => item.name === plantName);
  const plantsArray = [
    { category: 'Air Purifying Plants', plants: [
      { name: 'Snake Plant', image: 'https://unsplash.com', description: 'Produces oxygen at night and filters toxins.', cost: '$15' },
      { name: 'Spider Plant', image: 'https://unsplash.com', description: 'Filters formaldehyde and thrives indoors.', cost: '$12' },
      { name: 'Peace Lily', image: 'https://unsplash.com', description: 'Removes mold spores with white blooms.', cost: '$18' },
      { name: 'Boston Fern', image: 'https://unsplash.com', description: 'Natural humidifier that purifies indoor air.', cost: '$20' },
      { name: 'Rubber Plant', image: 'https://unsplash.com', description: 'Glossy leaves absorb airborne chemicals.', cost: '$22' },
      { name: 'Aloe Vera', image: 'https://unsplash.com', description: 'Purifies air and provides soothing gel.', cost: '$14' }
    ]},
    { category: 'Aromatic Fragrant Plants', plants: [
      { name: 'Lavender', image: 'https://unsplash.com', description: 'Calming floral scent for relaxation.', cost: '$20' },
      { name: 'Jasmine', image: 'https://unsplash.com', description: 'Sweet exotic fragrance for living spaces.', cost: '$18' },
      { name: 'Rosemary', image: 'https://unsplash.com', description: 'Invigorating herbal aroma for sunny windows.', cost: '$15' },
      { name: 'Mint', image: 'https://unsplash.com', description: 'Refreshing crisp scent for teas and garnishing.', cost: '$12' },
      { name: 'Lemon Balm', image: 'https://unsplash.com', description: 'Citrus-scented leaves that uplift mood.', cost: '$14' },
      { name: 'Hyacinth', image: 'https://unsplash.com', description: 'Vibrant fragrant spring flower spikes.', cost: '$22' }
    ]},
    { category: 'Low Maintenance & Medicinal Plants', plants: [
      { name: 'ZZ Plant', image: 'https://unsplash.com', description: 'Thrives in low light with infrequent watering.', cost: '$25' },
      { name: 'Pothos', image: 'https://unsplash.com', description: 'Trailing evergreen vine for any indoor spot.', cost: '$13' },
      { name: 'Jade Plant', image: 'https://unsplash.com', description: 'Resilient succulent requiring minimal care.', cost: '$16' },
      { name: 'Echinacea', image: 'https://unsplash.com', description: 'Traditional medicinal coneflower.', cost: '$17' },
      { name: 'Peppermint', image: 'https://unsplash.com', description: 'Soothing digestive herb for indoor pots.', cost: '$13' },
      { name: 'Chamomile', image: 'https://unsplash.com', description: 'Daisy-like blossoms for calming herbal tea.', cost: '$15' }
    ]}
  ];
  const handleAddToCart = (plant) => dispatch(addItem(plant));
  const handleContinueShopping = (e) => { if (e) e.preventDefault(); setShowCart(false); };

  return (
    <div>
      <nav className="navbar">
        <div className="tag" onClick={onHomeClick} style={{ cursor: 'pointer' }}>
          <img src="https://pixabay.com" alt="Logo" className="navbar-logo" />
          <div><h3>Paradise Nursery</h3><i>Where Green Meets Serenity</i></div>
        </div>
        <div className="nav-links">
          <button className="nav-btn" onClick={onHomeClick}>Home</button>
          <button className={`nav-btn ${!showCart ? 'active' : ''}`} onClick={() => setShowCart(false)}>Plants</button>
          <button className={`nav-btn cart-nav-btn ${showCart ? 'active' : ''}`} onClick={() => setShowCart(true)}>
            <svg xmlns="http://w3.org" viewBox="0 0 256 256" height="32" width="32" fill="none" stroke="white" strokeWidth="14"><circle cx="80" cy="216" r="12" fill="white" /><circle cx="184" cy="216" r="12" fill="white" /><path d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8" /></svg>
            <span className="cart_quantity_count">{totalCartQuantity}</span>
          </button>
        </div>
      </nav>
      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((cat, idx) => (
            <div key={idx} className="category-section">
              <h1 className="category-title">{cat.category}</h1>
              <div className="product-list">
                {cat.plants.map((plant, pIdx) => {
                  const added = isAddedToCart(plant.name);
                  return (
                    <div className="product-card" key={pIdx}>
                      <img className="product-image" src={plant.image} alt={plant.name} />
                      <div className="product-title">{plant.name}</div>
                      <div className="product-price">{plant.cost}</div>
                      <div className="product-description">{plant.description}</div>
                      <button className={`product-button ${added ? 'added-to-cart' : ''}`} disabled={added} onClick={() => handleAddToCart(plant)}>{added ? 'Added to Cart' : 'Add to Cart'}</button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}
export default ProductList;
