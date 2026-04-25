import React from 'react';
import { useAuth } from '../contexts/AuthContext';
interface HeaderProps {
  title: string;
}
const Header: React.FC<HeaderProps> = ({
  title
}) => {
  const {
    currentUser,
    currentAdmin
  } = useAuth();
  const user = currentUser || currentAdmin;
  return <header className="bg-gray-800 border-b border-gray-700 p-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold text-white">{title}</h1>
        {user && <div className="text-sm text-gray-300">
            {currentUser && `Welcome, ${currentUser.fullName}`}
            {currentAdmin && 'Admin Panel'}
          </div>}
      </div>
    </header>;
};
export default Header;