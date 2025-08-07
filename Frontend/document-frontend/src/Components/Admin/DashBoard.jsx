import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const AdminDashboardLayout = () => {
  const location = useLocation();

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
        <h2 className="text-2xl font-bold mb-8 text-center">Admin Dashboard</h2>
        <nav className="space-y-2">
          <Link to="/admin/assign" className={navLinkClass('/admin/assign')}>
            Assign Role
          </Link>
          <Link to="/admin/map" className={navLinkClass('/admin/map')}>
            Map Employee
          </Link>
          <Link to="/admin/users" className={navLinkClass('/admin/users')}>
            View Users
          </Link>
          <Link to="/admin/delete" className={navLinkClass('/admin/delete')}>
            Delete Employee
          </Link>
          <Link to="/admin/mapview" className={navLinkClass('/admin/mapview')}>
            Mappings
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

export default AdminDashboardLayout;
