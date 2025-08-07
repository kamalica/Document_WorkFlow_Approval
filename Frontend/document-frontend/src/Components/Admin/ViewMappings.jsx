import React, { useEffect, useState } from 'react';
import axios from '../../RefreshToken'; // your axios instance with refresh logic

const AdminMappingView = () => {
  const [mappings, setMappings] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMappings = async () => {
      try {
        const res = await axios.get('/api/mappings');
        setMappings(res.data.mappings);
      } catch (err) {
        setError('Failed to fetch mappings');
        console.error(err);
      }
    };

    fetchMappings();
  }, []);

  return (
    <div className="min-h-screen bg-white p-8">
      <h2 className="text-3xl font-bold text-[#003B91] mb-6 text-center">
        Employee-Manager Mapping
      </h2>

      {error && (
        <p className="text-red-500 text-center mb-4">{error}</p>
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
          <thead className="bg-[#003B91] text-white">
            <tr>
              <th className="px-6 py-3 text-left">ID</th>
              <th className="px-6 py-3 text-left">Employee ID</th>
              <th className="px-6 py-3 text-left">Manager ID</th>
              <th className="px-6 py-3 text-left">Assigned By</th>
              <th className="px-6 py-3 text-left">Assigned At</th>
            </tr>
          </thead>
          <tbody>
            {mappings.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center p-6">
                  No mappings available.
                </td>
              </tr>
            ) : (
              mappings.map((map) => (
                <tr key={map.id} className="border-t hover:bg-gray-100">
                  <td className="px-6 py-4">{map.id}</td>
                  <td className="px-6 py-4">{map.employee_id}</td>
                  <td className="px-6 py-4">{map.manager_id}</td>
                  <td className="px-6 py-4">{map.assigned_by}</td>
                  <td className="px-6 py-4">
                    {new Date(map.assigned_at).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminMappingView;
