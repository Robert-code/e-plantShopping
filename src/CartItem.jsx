import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const calculateTotalAmount = () => cart.reduce((t, i) => t + parseFloat(i.cost.substring(1)) * i.quantity, 0).toFixed(2);
  const calculateTotalPlants = () => cart.reduce((t, i) => t + i.quantity, 0);
  const calculateTotalCost = (item) => (parseFloat(item.cost.substring(1)) * item.quantity).toFixed(2);
  const handleCheckoutShopping = () => alert('Coming Soon! Thank you for shopping with Paradise Nursery.');
  const handleIncrement = (item) => dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  const handleDecrement = (item) => item.quantity > 1 ? dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 })) : dispatch(removeItem(item.name));
  const handleRemove = (item) => dispatch(removeItem(item.name));

  return (
    <div className="cart-container">
      <h2 className="cart-summary-header">Total Plants in Cart: {calculateTotalPlants()}</h2>
      <h2 className="cart-summary-header">Total Cart Amount: ${calculateTotalAmount()}</h2>
      {cart.length === 0 ? <p className="empty-cart-msg">Your shopping cart is currently empty.</p> : (
        <div>
          {cart.map((item) => (
            <div className="cart-item" key={item.name}>
              <img className="cart-item-image" src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-cost">Unit Price: {item.cost}</div>
                <div className="cart-item-quantity">
                  <button className="cart-item-button cart-item-button-dec" onClick={() => handleDecrement(item)}>-</button>
                  <span className="cart-item-quantity-value">{item.quantity}</span>
                  <button className="cart-item-button cart-item-button-inc" onClick={() => handleIncrement(item)}>+</button>
                </div>
                <div className="cart-item-total">Total: ${calculateTotalCost(item)}</div>
                <button className="cart-item-delete" onClick={() => handleRemove(item)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="continue_shopping_btn">
        <button className="get-started-button" onClick={onContinueShopping}>Continue Shopping</button>
        <br />
        <button className="get-started-button checkout-btn" onClick={handleCheckoutShopping}>Checkout</button>
      </div>
    </div>
  );
};
export default CartItem;
