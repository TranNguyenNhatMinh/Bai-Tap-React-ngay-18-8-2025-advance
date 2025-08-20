import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProductList = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then((response) => {
        setProducts(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the products!', error);
        alert('Failed to fetch products. Please try again later.');
        navigate('/');
      });
  }, [navigate]);

  // Thêm sản phẩm vào giỏ hàng và lưu vào localStorage
  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const existingIndex = cart.findIndex(item => item.id === product.id);
    if (existingIndex >= 0) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
  };

  // Điều hướng tới trang chi tiết sản phẩm
  const viewDetails = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div>
      <h1>Welcome to ProductList</h1>
      <div className='product-list' style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {products.map((product) => (
          <div key={product.id} className='product-item' style={{ border: '1px solid #ccc', padding: '10px', width: '250px' }}>
            <h2>{product.title}</h2>
            <img src={product.image} alt={product.title} style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
            <p>Price: ${product.price}</p>
            <p>{product.description.substring(0, 100)}...</p>
            <button onClick={() => addToCart(product)} style={{ marginRight: '10px' }}>Add to Cart</button>
            <button onClick={() => viewDetails(product.id)}>View Details</button>
          </div>
        ))}
      </div>

      <button onClick={() => navigate('/cart')} style={{ marginTop: '20px' }}>
        Go to Cart
      </button>

      <button onClick={() => navigate('/productManager')} style={{ marginTop: '20px', marginLeft: '10px' }}>
        Go to Product Manager
      </button>
    </div>
  );
};

export default ProductList;
