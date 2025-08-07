import React, { useContext } from 'react';
import './navbar.css';
import { createData } from "../ParentComponent";
import { FaShoppingCart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const { cardData } = useContext(createData);
  const navigate = useNavigate();

  const handleCart = () => {
    navigate('/cart');
  };

  const cartCount = cardData
    .filter(item => item.addedToCart)
    .reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      <div className='navbar'>
        <div className='nav-brand'>Logo</div>

        <div className='nav-items'>
          <a href=''>Home</a>
          <a href=''>About</a>
          <a href=''>Service</a>
          <a href=''>Contact</a>
        </div>

        <div className='nav-cart' onClick={handleCart}>
          <span className='cart-count'>
            <FaShoppingCart />
            <span className='cart-badge'>{cartCount}</span>
          </span>
        </div>

        <div className='nav-login'>
          <button onClick={() => navigate('/login')}>Login</button>
          <button onClick={() => navigate('/register')} style={{ marginLeft: '10px' }}>Register</button>
        </div>
      </div>
    </>
  );
}

export default Navbar;