import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
const AdminLayout: React.FC = () => {
  return <div className="flex flex-col lg:flex-row h-screen bg-gray-900 text-white">
      <Sidebar isAdmin />
      <div className="flex-1 flex flex-col overflow-hidden pt-14 lg:pt-0">
        <main className="flex-1 overflow-y-auto bg-gray-900">
          <div className="p-4 lg:p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>;
};
export default AdminLayout;