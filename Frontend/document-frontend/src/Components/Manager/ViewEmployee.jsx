import React, { useEffect, useState } from 'react';
import axios from '../../RefreshToken';

const ViewEmployee = () => {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await axios.get('http://localhost:8000/team/emp');
        setEmployees(res.data.employees);
        setError('');
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || 'Error fetching team');
      }
    };

    fetchTeam();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-4xl">
        <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">Manager Dashboard</h2>

        {error && <p className="text-red-600 text-center mb-4">{error}</p>}

        {employees.length === 0 ? (
          <p className="text-gray-600 text-center">No employees assigned to you.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full table-auto border border-gray-300 rounded">
              <thead className="bg-blue-100 text-blue-800">
                <tr>
                  <th className="px-4 py-2 text-left">Name</th>
                  <th className="px-4 py-2 text-left">Email</th>
                  <th className="px-4 py-2 text-left">Role</th>
                  <th className="px-4 py-2 text-left">Role-Based ID</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id} className="border-t border-gray-200">
                    <td className="px-4 py-2">{emp.name}</td>
                    <td className="px-4 py-2">{emp.email}</td>
                    <td className="px-4 py-2 capitalize">{emp.role}</td>
                    <td className="px-4 py-2">{emp.role_based_id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewEmployee;
