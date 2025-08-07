import React from 'react';
import { FaUserShield, FaUsersCog, FaDatabase } from 'react-icons/fa';

const AdminHome = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-5xl">
        <h1 className="text-3xl font-bold text-[#003B91] mb-4">Welcome, Admin!</h1>
        <p className="text-gray-700 mb-6">
          You have full control over user roles, team mappings, and data insights. Use the options on the sidebar to manage your platform efficiently.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#003B91] text-white p-6 rounded-lg shadow hover:scale-105 transition">
            <FaUserShield className="text-3xl mb-2" />
            <h3 className="text-xl font-semibold">Assign Roles</h3>
            <p className="text-sm">Grant admin, employee, or manager access to users.</p>
          </div>
          <div className="bg-[#003B91] text-white p-6 rounded-lg shadow hover:scale-105 transition">
            <FaUsersCog className="text-3xl mb-2" />
            <h3 className="text-xl font-semibold">Map Employees</h3>
            <p className="text-sm">Connect employees to their respective managers.</p>
          </div>
          <div className="bg-[#003B91] text-white p-6 rounded-lg shadow hover:scale-105 transition">
            <FaDatabase className="text-3xl mb-2" />
            <h3 className="text-xl font-semibold">Manage Data</h3>
            <p className="text-sm">View, update or delete platform data securely.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
