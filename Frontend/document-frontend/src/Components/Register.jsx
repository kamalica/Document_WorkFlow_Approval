import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../RefreshToken';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // Clear error on input change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);  

    try {
      const res = await axios.post('http://localhost:8000/user/register', formData, {
        withCredentials: true,
        headers: {
          'Content-Type': 'application/json',
        },
      });

      alert(res.data.message);
    } catch (error) {
      console.error('Error:', error);

      if (error.response && error.response.data && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError('Registration failed. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#eef2ff]">
      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-[#114499] mb-6 text-center">Register</h2>

        {error && <p className="text-red-600 mb-4 text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#114499] mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-4 py-2 border border-[#114499] rounded-md focus:outline-none focus:ring-2 focus:ring-[#114499]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#114499] mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="w-full px-4 py-2 border border-[#114499] rounded-md focus:outline-none focus:ring-2 focus:ring-[#114499]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#114499] mb-1">Password</label>
            <input
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-[#114499] rounded-md focus:outline-none focus:ring-2 focus:ring-[#114499]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#114499] text-white py-2 rounded-md hover:bg-[#0d357a] transition duration-300"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-sm text-[#114499] mt-4">
          Already have an account?{' '}
          <Link to="/login" className="underline hover:text-[#0d357a]">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
