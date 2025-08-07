import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../RefreshToken';
import {jwtDecode} from 'jwt-decode'

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8000/user/login', formData, {
        withCredentials: true
      });

      const token = res.data.accessToken;
      localStorage.setItem('token',token);
      
      const decoded = jwtDecode(token);
      const role = decoded.role;

      if (role === 'admin') {
      navigate('/admin');
    } else if (role === 'manager') {
      navigate('/manager');
    } else if (role === 'employee') {
      navigate('/employee');
    } else {
      navigate('/unauthorized');
    }

    } catch (err) {
      console.error(err);
      alert('Login failed');e
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f7ff]">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-[#0b3d91] mb-6">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold mb-1 text-[#0b3d91]">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="john@example.com"
              className="w-full px-4 py-2 border border-[#0b3d91] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1 text-[#0b3d91]">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-[#0b3d91] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#0b3d91] text-white py-2 rounded-md font-semibold hover:bg-[#0940a1] transition"
          >
            Login
          </button>
        </form>
        <p className="text-center text-sm text-gray-600 mt-4">
          Don’t have an account?{' '}
          <Link to="/" className="text-[#0b3d91] font-medium hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
