import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import './buy.css';
import { createData } from '../ParentComponent';
import { FaHeart, FaRegHeart, FaShoppingCart } from 'react-icons/fa';

function Buy() {
  const { id } = useParams();
  const { cardData } = useContext(createData);

  const product = cardData.find((item) => item.id === parseInt(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="buy-page">
      <div className="buy-card">
        <img
          src={require(`../image/${product.img}`)}
          alt={product.name}
          className="buy-image"
        />

        <div className="buy-details">
          <h2>{product.name}</h2>
          <p><strong>Price:</strong> ${product.Price}</p>
          <p><strong>Quantity:</strong> {product.quantity}</p>


          <p>
            <strong>Liked:</strong>{' '}
            {product.like ? <FaHeart color="red" /> : <FaRegHeart />}
          </p>

          <p>
            <strong>Added to Cart:</strong>{' '}
            <FaShoppingCart color={product.addedToCart ? "green" : "gray"} />
          </p>

          <h4>Other Views:</h4>
          <div className="buy-thumbs">
            {product.subimg.map((img, index) => (
              <img
                key={index}
                src={require(`../image/${img}`)}
                alt={`thumb-${index}`}
                className="thumb"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Buy;
