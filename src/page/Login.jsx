import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css'; // Import CSS file for styling

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); // Ngăn chặn hành động mặc định của form
    const validEmail = 'user@gmail.com';
    const validPassword = 'password123';

    if (email === validEmail && password === validPassword) {
      alert('Login successful!');
      navigate('/ProductList'); // Giả sử bạn muốn chuyển hướng về trang chính
      const userData = {
        email: validEmail,
        password: validPassword,
      };
      // Lưu thông tin người dùng vào localStorage
      localStorage.setItem('userData', JSON.stringify(userData));
    } else {
      alert("Invalid email or password");
      setEmail(''); // Xóa giá trị email    
      setPassword(''); // Xóa giá trị password
    }

  }
  return (
    <div className='login-container'>
      <form onSubmit={handleSubmit} className="login-form">
        <h1 className='login-title'>Login</h1>
        <input className='login-input'
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)} //thay doi theo oinput
          required
        />
        <input className='login-input'
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)} //thay doi theo o input
          required
        />
        <br />
        <button  className='button-login'  type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login