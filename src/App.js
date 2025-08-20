import logo from './logo.svg';
import './App.css';
import { BrowserRouter } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import Login from './page/Login';
import ProductList from './page/ProductList';
import CartPage from './page/CartPage';
import ProductDetail from './page/ProductDetail';
import ProductManager from './page/ProductManager';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/ProductList" element={<ProductList />} />
          <Route path="/cart" element={<CartPage/>} />
          <Route path="/product/:id" element={<ProductDetail/>}/>
          <Route path="/productManager" element={<ProductManager/>} />
          <Route path="*" element={<h1>Page Not Found</h1>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
