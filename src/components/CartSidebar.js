import React, { useContext, useEffect } from 'react'
import "./CartSidebar.css"
import { useNavigate } from 'react-router-dom'
import { createData } from '../ParentComponent';
function CartSidebar() {

  const { cardData, setCardData } = useContext(createData);

  const navigate = useNavigate();

  const cartItems = cardData.filter((item) => item.addedToCart);

  console.log(cartItems);

  const changeQty = (id, value) => {
    const updated = cardData.map((item) => {
      if (item.id === id) {
        const newQty = item.quantity + value;

        if (newQty > item.maxQty) {
          alert(`Maximum quantity for ${item.name} is ${item.maxQty}`);
          return item;
        }

        if (newQty < 1) {
          alert("Quantity cannot be less than 1");
          return item;
        }

        return { ...item, quantity: newQty };
      }
      return item;
    });

    setCardData(updated);
  };

  const removeFromCart = (id) => {
    const updated = cardData.map(item =>
      item.id === id ? { ...item, addedToCart: false } : item
    );
    setCardData(updated);
  };

  useEffect(() => {
  localStorage.setItem('cardData', JSON.stringify(cardData));
}, [cardData]);



  return (
    <>
      <div className="cart-page">
        {cartItems.length === 0 ? (
          <>
            <h2>Your Cart is Empty</h2>
            <p>Add Some Products</p>
            <button className="continue-shopping" onClick={() => navigate('/')}>
              Continue Shopping
            </button>
          </>
        ) : (
          <>
            <h2>Your Cart</h2>
            <ul className="cart-list">
              {cartItems.map(item => (
                <li key={item.id} className="cart-item">
                  <img src={item.img} alt={item.name} className="cart-item-img" />
                  <div>
                    <h4>{item.name}</h4>
                    <p>Price: ${item.Price}</p>

                    {/* Quantity Controls */}
                    <div className="quantity-controls">
                      <button onClick={() => changeQty(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => changeQty(item.id, 1)}>+</button>
                    </div>

                    <p><strong>Subtotal: ${item.Price * item.quantity}</strong></p>
                    <button onClick={() => removeFromCart(item.id)} className='remove-btn'>Remove</button>
                  </div>
                </li>
              ))}

            </ul>

            {/* Total and Checkout */}
            <div className="cart-summary">
              <h3>Total: ${cartItems.reduce((acc, item) => acc + item.Price * item.quantity, 0)}</h3>
              <button className="checkout-button" onClick={() => alert("Proceeding to checkout...")}>
                Checkout
              </button>
            </div>

            <button className="continue-shopping" onClick={() => navigate('/')}>
              Continue Shopping
            </button>
          </>
        )}
      </div>


    </>
  )
}

export default CartSidebar