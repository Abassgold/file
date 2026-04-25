import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { HomeIcon, WalletIcon, UserIcon, FileTextIcon, ArrowDownToLineIcon, HistoryIcon, UsersIcon, CheckCircleIcon, ClipboardCheckIcon, CreditCardIcon, LogOutIcon, MenuIcon, XIcon } from 'lucide-react';
interface SidebarProps {
  isAdmin?: boolean;
}
const Sidebar: React.FC<SidebarProps> = ({
  isAdmin = false
}) => {
  const {
    signOut
  } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };
  const userNavItems = [{
    name: 'Dashboard',
    path: '/user/dashboard',
    icon: <HomeIcon size={18} />
  }, {
    name: 'KYC Verification',
    path: '/user/kyc',
    icon: <UserIcon size={18} />
  }, {
    name: 'Apply for Loan',
    path: '/user/loan/apply',
    icon: <FileTextIcon size={18} />
  }, {
    name: 'Withdraw Loan',
    path: '/user/loan/withdraw',
    icon: <ArrowDownToLineIcon size={18} />
  }, {
    name: 'Wallet',
    path: '/user/wallet',
    icon: <WalletIcon size={18} />
  }, {
    name: 'Repay Loan',
    path: '/user/loan/repay',
    icon: <CreditCardIcon size={18} />
  }, {
    name: 'Loan History',
    path: '/user/loan/history',
    icon: <HistoryIcon size={18} />
  }];
  const adminNavItems = [{
    name: 'Dashboard',
    path: '/admin/dashboard',
    icon: <HomeIcon size={18} />
  }, {
    name: 'User Management',
    path: '/admin/users',
    icon: <UsersIcon size={18} />
  }, {
    name: 'KYC Approval',
    path: '/admin/kyc/approval',
    icon: <CheckCircleIcon size={18} />
  }, {
    name: 'Loan Approval',
    path: '/admin/loan/approval',
    icon: <ClipboardCheckIcon size={18} />
  }, {
    name: 'Repayment Tracking',
    path: '/admin/repayments',
    icon: <CreditCardIcon size={18} />
  }];
  const navItems = isAdmin ? adminNavItems : userNavItems;
  return <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-20 bg-gray-900 border-b border-gray-700 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <CreditCardIcon className="h-6 w-6 text-indigo-500 mr-2" />
          <h1 className="text-lg font-bold text-white">Loan App</h1>
        </div>
        <button onClick={toggleMobileMenu} className="text-gray-300 hover:text-white focus:outline-none">
          {isMobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>
      {/* Mobile menu */}
      <div className={`lg:hidden fixed inset-0 z-10 bg-gray-900 bg-opacity-90 transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={closeMobileMenu}>
        <div className={`fixed top-0 left-0 bottom-0 w-64 bg-gray-900 shadow-lg transition-transform duration-300 ease-in-out transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`} onClick={e => e.stopPropagation()}>
          <div className="p-4 border-b border-gray-700 mt-12">
            <h1 className="text-xl font-bold text-white">Loan App</h1>
          </div>
          <nav className="py-4 overflow-y-auto h-[calc(100%-8rem)]">
            <ul className="space-y-1">
              {navItems.map(item => <li key={item.path}>
                  <NavLink to={item.path} className={({
                isActive
              }) => `flex items-center px-4 py-2 text-sm font-medium rounded-md ${isActive ? 'bg-gray-800 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`} onClick={closeMobileMenu}>
                    <span className="mr-3">{item.icon}</span>
                    {item.name}
                  </NavLink>
                </li>)}
            </ul>
          </nav>
          <div className="absolute bottom-0 w-full p-4 border-t border-gray-700">
            <button onClick={() => {
            signOut();
            closeMobileMenu();
          }} className="flex items-center w-full px-4 py-2 text-sm font-medium text-gray-300 rounded-md hover:bg-gray-700 hover:text-white">
              <LogOutIcon size={18} className="mr-3" />
              Sign Out
            </button>
          </div>
        </div>
      </div>
      {/* Desktop sidebar */}
      <div className="hidden lg:flex h-full bg-gray-900 w-64 flex-col">
        <div className="p-4 border-b border-gray-700">
          <h1 className="text-xl font-bold text-white">Loan App</h1>
        </div>
        <nav className="flex-1 py-4 overflow-y-auto">
          <ul className="space-y-1">
            {navItems.map(item => <li key={item.path}>
                <NavLink to={item.path} className={({
              isActive
            }) => `flex items-center px-4 py-2 text-sm font-medium rounded-md ${isActive ? 'bg-gray-800 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}>
                  <span className="mr-3">{item.icon}</span>
                  {item.name}
                </NavLink>
              </li>)}
          </ul>
        </nav>
        <div className="p-4 border-t border-gray-700">
          <button onClick={signOut} className="flex items-center w-full px-4 py-2 text-sm font-medium text-gray-300 rounded-md hover:bg-gray-700 hover:text-white">
            <LogOutIcon size={18} className="mr-3" />
            Sign Out
          </button>
        </div>
      </div>
    </>;
};
export default Sidebar;