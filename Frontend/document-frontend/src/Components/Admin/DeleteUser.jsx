import React, { useState } from 'react';
import axios from '../../RefreshToken';

const DeleteUser = () => {
  const [roleBasedId, setRoleBasedId] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleDelete = async () => {
    try {
      const response = await axios.post('/users/delete', { id: roleBasedId });
      setMessage(response.data.message);
      setError('');
      setRoleBasedId('');
    } catch (err) {
      setError(err.response?.data?.message || 'Error deleting user');
      setMessage('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-[#003B91] mb-6 text-center">Delete User</h2>

        <label className="block mb-2 text-sm font-medium text-gray-700">
          Role-Based ID
        </label>
        <input
          type="text"
          placeholder="Enter role-based ID (e.g. u1)"
          value={roleBasedId}
          onChange={(e) => setRoleBasedId(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-[#003B91]"
        />

        <button
          onClick={handleDelete}
          className="w-full bg-[#003B91] text-white py-2 rounded-md hover:bg-[#002f74] transition duration-300"
        >
          Delete User
        </button>

        {message && <p className="text-green-600 mt-4 text-center">{message}</p>}
        {error && <p className="text-red-600 mt-4 text-center">{error}</p>}
      </div>
    </div>
  );
};

export default DeleteUser;
