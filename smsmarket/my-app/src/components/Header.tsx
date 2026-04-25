'use client'
import axios from 'axios';
import React, { use, useEffect, useState } from 'react';
interface HeaderProps {
  title: string;
  isUser?: boolean;
}
interface user {
  user: string;
}
const Header = ({ title, isUser }: HeaderProps) => {
  const [user, setUser] = useState('')
  useEffect(() => {
    if (user || user !== '') return;
    const fetchUser = async () => {
      const res = await axios.get<user>('/api/user')
      setUser(res.data.user)
    }
    fetchUser();
  }, [])
  return <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
  <div className="flex justify-between items-center">
    
    {/* Page title */}
    <h1 className="text-xl font-semibold text-white">
      {title}
    </h1>

    {/* Right side */}
    <div className="flex items-center gap-4">

      {/* Wallet balance */}
      <div className="flex items-center gap-2 bg-gray-700 px-4 py-1.5 rounded-md">
        <span className="text-xs text-gray-400">Balance</span>
        <span className="text-sm font-semibold text-indigo-400">
          ₦0.00
        </span>
      </div>

      {/* User avatar */}
      {user && isUser && (
        <div className="flex items-center justify-center h-9 w-9 rounded-full bg-indigo-600 text-white font-semibold text-sm shadow-sm">
          AA
        </div>
      )}
    </div>
  </div>
</header>
;
};
export default Header;