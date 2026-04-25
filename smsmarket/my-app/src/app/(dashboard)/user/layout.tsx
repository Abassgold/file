import Sidebar from '@/components/Sidebar';
import React from 'react'

const UserLayout = ({ children }: { children: React.ReactNode }) => {
  return (
      <div className="flex flex-col lg:flex-row h-screen bg-gray-900 text-white">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden pt-14 lg:pt-0 py-2">
          <main className="flex-1 overflow-y-auto bg-gray-900">
            <div className="p-4 lg:p-6">
              {children}
            </div>
          </main>
        </div>
      </div>
  )
}

export default UserLayout;