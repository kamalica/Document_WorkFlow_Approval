import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white p-10 rounded-2xl shadow-lg max-w-lg text-center border-t-8 border-[#003B91]">
        <div className="text-6xl mb-4"></div>
        <h1 className="text-2xl font-bold text-[#003B91] mb-2">Unauthorized Access</h1>
        <p className="text-gray-700 mb-6">
          You do not have permission to view this page.
        </p>
        <p className="text-sm text-gray-600 mb-6">
          Please contact your administrator if you believe this is a mistake.
        </p>
        <Link
          to="/"
          className="inline-block bg-[#003B91] text-white px-6 py-2 rounded-md hover:bg-[#002f74] transition"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
