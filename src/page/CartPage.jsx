import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
        setCartItems(savedCart);
    }, []);

    const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const navigate = useNavigate();
    const handleBackToProductList = () => {
        navigate('/ProductList');
    };


    return (
        <div>
            <h1>Your Cart</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    <ul>
                        {cartItems.map(item => (
                            <li key={item.id}>
                                {item.title} - ${item.price} x {item.quantity}
                            </li>
                        ))}
                    </ul>
                    <h3>Total: ${totalPrice.toFixed(2)}</h3>
                </>
            )}
            <button onClick={() => {
                localStorage.removeItem('cart');
                setCartItems([]);
                alert('Cart cleared!');
            }}>
                Clear Cart
            </button>
            <button onClick={handleBackToProductList}>BackToProductList</button>

        </div>
    );
};

export default CartPage;
