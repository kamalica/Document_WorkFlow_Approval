import React, { useState } from 'react';
import axios from '../../RefreshToken';

const AssignRole = () => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');

  const handleAssign = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.patch('http://localhost:8000/test/assign-role', { email, role }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Role assigned successfully');
      setEmail('');
      setRole('');
    } catch (error) {
      alert(error.response?.data?.message || 'Error assigning role');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-[#0a3c90] mb-6">Assign Role</h2>

        <label className="block text-gray-700 font-medium mb-1">User Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter user email"
          className="w-full px-4 py-2 border rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-[#0a3c90]"
        />

        <label className="block text-gray-700 font-medium mb-1">Select Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full px-4 py-2 border rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-[#0a3c90]"
        >
          <option value="">-- Select Role --</option>
          <option value="employee">Employee</option>
          <option value="manager">Manager</option>
        </select>

        <button
          onClick={handleAssign}
          className="w-full bg-[#0a3c90] hover:bg-[#083078] text-white font-semibold py-2 rounded-md transition duration-300"
        >
          Assign Role
        </button>
      </div>
    </div>
  );
};

export default AssignRole;
