import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const handleAddProduct = (e) => {
    e.preventDefault();
    const newProduct = {
      id: Date.now(),
      title,
      price: parseFloat(price),
      description,
      image,
    };
    setProducts(prev => [...prev, newProduct]);
    setTitle('');
    setPrice('');
    setDescription('');
    setImage('');
    alert('Product added successfully!');
  };
  const navigate = useNavigate();
  const handleBackToProductList = () => {
    navigate('/ProductList');
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Product Manager</h1>

      <form onSubmit={handleAddProduct} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
          style={{ marginRight: '10px' }}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={e => setPrice(e.target.value)}
          required
          style={{ marginRight: '10px', width: '100px' }}
        />
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={e => setImage(e.target.value)}
          required
          style={{ marginRight: '10px' }}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          required
          style={{ marginRight: '10px', width: '300px' }}
        />
        <button type="submit">Add Product</button>
      </form>

      {products.length === 0 ? (
        <p>No products added yet.</p>
      ) : (
        <table border="1" cellPadding="8" cellSpacing="0" style={{ width: '100%', textAlign: 'left' }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Price ($)</th>
              <th>Image</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {products.map(prod => (
              <tr key={prod.id}>
                <td>{prod.id}</td>
                <td>{prod.title}</td>
                <td>{prod.price.toFixed(2)}</td>
                <td><img src={prod.image} alt={prod.title} width="60" /></td>
                <td>{prod.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
        <button onClick={() => setProducts([])} style={{ marginTop: '20px' }}>
            Clear Products
        </button>
        <button onClick={handleBackToProductList}>Back to ProductList</button>
    </div>
  );
};

export default ProductManager;
