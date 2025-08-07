import React from 'react';
import { FaUpload, FaFolderOpen, FaComments } from 'react-icons/fa';

const EmployeeHome = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB] px-4">
      <div className="bg-white p-10 rounded-xl shadow-lg max-w-5xl w-full">
        <h1 className="text-3xl font-bold text-[#003B91] mb-4 text-center">Welcome, Employee!</h1>
        <p className="text-gray-600 mb-8 text-center">
          Upload your documents, manage your submissions, and review feedback from your manager.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#003B91] text-white p-6 rounded-lg shadow hover:scale-[1.03] transition cursor-pointer">
            <FaUpload className="text-4xl mb-3 mx-auto" />
            <h3 className="text-xl font-semibold text-center mb-1">Upload Documents</h3>
            <p className="text-sm text-center">Submit your project files for review.</p>
          </div>

          <div className="bg-[#003B91] text-white p-6 rounded-lg shadow hover:scale-[1.03] transition cursor-pointer">
            <FaFolderOpen className="text-4xl mb-3 mx-auto" />
            <h3 className="text-xl font-semibold text-center mb-1">My Documents</h3>
            <p className="text-sm text-center">Access and manage your uploaded files.</p>
          </div>

          <div className="bg-[#003B91] text-white p-6 rounded-lg shadow hover:scale-[1.03] transition cursor-pointer">
            <FaComments className="text-4xl mb-3 mx-auto" />
            <h3 className="text-xl font-semibold text-center mb-1">Check Feedback</h3>
            <p className="text-sm text-center">View feedback and make improvements.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeHome;
