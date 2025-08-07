import React from 'react';
import { FaClipboardCheck, FaUsers, FaComments } from 'react-icons/fa';

const ManagerHome = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f4f7fc] px-4">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-5xl">
        <h1 className="text-3xl font-bold text-[#003B91] mb-4">Welcome, Manager!</h1>
        <p className="text-gray-700 mb-6">
          Review team documents, give structured feedback, and ensure project quality. Lead your team with clarity and efficiency.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#003B91] text-white p-6 rounded-lg shadow hover:scale-105 transition duration-200">
            <FaClipboardCheck className="text-3xl mb-2" />
            <h3 className="text-xl font-semibold">Review Documents</h3>
            <p className="text-sm">Analyze and approve team submissions.</p>
          </div>
          <div className="bg-[#003B91] text-white p-6 rounded-lg shadow hover:scale-105 transition duration-200">
            <FaUsers className="text-3xl mb-2" />
            <h3 className="text-xl font-semibold">Team Overview</h3>
            <p className="text-sm">Monitor your team’s structure and activity.</p>
          </div>
          <div className="bg-[#003B91] text-white p-6 rounded-lg shadow hover:scale-105 transition duration-200">
            <FaComments className="text-3xl mb-2" />
            <h3 className="text-xl font-semibold">Feedback</h3>
            <p className="text-sm">Send improvement suggestions or approvals.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerHome;
