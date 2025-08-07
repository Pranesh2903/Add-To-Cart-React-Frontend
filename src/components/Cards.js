import React, { useContext, useEffect, useState } from 'react';
import { createData } from '../ParentComponent';
import './cards.css';
import { FaHeart, FaRegHeart, FaEye } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function Cards() {
    const { cardData, setCardData } = useContext(createData);
    const [activeSubImageIndex, setActiveSubImageIndex] = useState({});
    const [searchTerm, setSearchTerm] = useState('');

    const navigate = useNavigate();

    const toggleLike = (id) => {
        const updated = cardData.map((item) =>
            item.id === id ? { ...item, like: !item.like } : item
        );
        setCardData(updated);
    };

    const changeQty = (id, value) => {
        const updated = cardData.map((item) => {
            if (item.id === id) {
                const newQty = item.quantity + value;
                if (newQty > item.maxQty) {
                    alert(`Maximum quantity for ${item.name} is ${item.maxQty}`);
                    return item;
                }
                if (newQty < 1) {
                    alert(`Quantity cannot be less than 1`);
                    return item;
                }
                return { ...item, quantity: newQty };
            }
            return item;
        });

        setCardData(updated);
    };

    const handleBuyNow = (id) => {
        navigate(`/buy/${id}`);
    };

    const handleAddToCart = (id) => {
        const updated = cardData.map((item) => {
            if (item.id === id) {
                const newQty = item.addedToCart ? item.quantity + 1 : item.quantity;

                if (newQty > item.maxQty) {
                    alert(`Maximum quantity for ${item.name} is ${item.maxQty}`);
                    return item;
                }

                return {
                    ...item,
                    addedToCart: true,
                    quantity: newQty,
                };
            }
            return item;
        });

        setCardData(updated);

        const product = updated.find(item => item.id === id);
        alert(`${product.name} added to cart! Quantity: ${product.quantity}`);
    };


    useEffect(() => {
        localStorage.setItem('cardData', JSON.stringify(cardData));
    }, [cardData]);

    const filteredCards = cardData.filter((item) => {
        return item.name.toLowerCase().includes(searchTerm.toLowerCase());

    })

    return (

        <>
            <div className='search-container'>
                <input type='text' placeholder='Search Products' className='search-input' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />

            </div>
            <div className="card-container">
                {
                    filteredCards.map((item) => {
                        const activeSubImg = item.subimg?.[activeSubImageIndex[item.id]] || item.img;

                        return (
                            <div className="card" key={item.id}>
                                <img src={activeSubImg} alt={item.name} className="card-image" />

                                <div className="card-body">
                                    <div className="card-header">
                                        <h3 className="card-title">{item.name}</h3>
                                        <span className="like-icon" onClick={() => toggleLike(item.id)}>
                                            {item.like ? <FaHeart color="red" /> : <FaRegHeart />}
                                        </span>
                                    </div>

                                    <p className="card-price">${item.Price}</p>

                                    <div className="quantity-controls">
                                        <button onClick={() => changeQty(item.id, -1)}>-</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => changeQty(item.id, 1)}>+</button>
                                    </div>

                                    <div className="subimg-thumbnails">
                                        {item.subimg.map((img, index) => (
                                            <img
                                                key={index}
                                                src={img}
                                                alt={`sub-${index}`}
                                                className={`thumb ${activeSubImageIndex[item.id] === index ? 'active' : ''}`}
                                                onClick={() =>
                                                    setActiveSubImageIndex(prev => ({
                                                        ...prev,
                                                        [item.id]: index,
                                                    }))
                                                }
                                            />
                                        ))}
                                    </div>

                                    <button className="card-icon-button" onClick={() => handleBuyNow(item.id)} title="View Product">
                                        <FaEye/>
                                    </button>

                                    <button className="card-button" onClick={() => handleAddToCart(item.id)}>
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        );
                    })
                }
            </div>
        </>
    );
}

export default Cards;
