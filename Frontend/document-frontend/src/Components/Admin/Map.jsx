// components/admin/MapEmployeeManager.jsx
import React, { useState } from 'react';
import axios from '../../RefreshToken';

const MapEmployeeManager = () => {
  const [employeeId, setEmployeeId] = useState('');
  const [managerId, setManagerId] = useState('');

  const handleMap = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        'http://localhost:8000/roles/map-role',
        { employee_id: employeeId, manager_id: managerId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Mapping successful');
    } catch (error) {
      alert(error.response?.data?.message || 'Mapping failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 shadow-lg rounded-xl">
        <h2 className="text-2xl font-bold text-center text-blue-900 mb-6">Map Employee to Manager</h2>

        <label className="block text-gray-700 font-medium mb-1">Employee ID</label>
        <input
          type="text"
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
          placeholder="Enter employee ID"
          className="w-full px-4 py-2 border rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <label className="block text-gray-700 font-medium mb-1">Manager ID</label>
        <input
          type="text"
          value={managerId}
          onChange={(e) => setManagerId(e.target.value)}
          placeholder="Enter manager ID"
          className="w-full px-4 py-2 border rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={handleMap}
          className="w-full bg-blue-900 text-white py-2 rounded-md hover:bg-blue-800 transition duration-300"
        >
          Map
        </button>
      </div>
    </div>
  );
};

export default MapEmployeeManager;
