import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const EmployeeLayout = () => {
  const location = useLocation();

  // Dynamic styling for nav links
  const navLinkClass = (path) =>
    `block px-4 py-2 rounded-lg text-center font-medium transition duration-200 ${
      location.pathname === path
        ? 'bg-white text-[#003B91]'
        : 'bg-[#002f74] text-white hover:bg-[#00275f]'
    }`;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-[#003B91] text-white p-6 shadow-md">
        <h2 className="text-2xl font-bold mb-8 text-white text-center">Employee Dashboard</h2>
        <nav className="space-y-2">
          <Link
            to="/employee/upload"
            className={navLinkClass('/employee/upload')}
          >
            Upload Document
          </Link>
          <Link
            to="/employee/getDocs"
            className={navLinkClass('/employee/getDocs')}
          >
            My Documents
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default EmployeeLayout;
