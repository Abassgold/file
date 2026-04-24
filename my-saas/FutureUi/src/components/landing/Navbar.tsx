import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MenuIcon, XIcon, MoonIcon, SunIcon } from 'lucide-react';
import { Button } from '../ui/Button';
export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    // This would need to be connected to the app's dark mode state
  };
  return <nav className="bg-white dark:bg-secondary-900 sticky top-0 z-50 shadow-sm border-b border-secondary-200 dark:border-secondary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <div className="w-10 h-10 bg-primary-700 rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="ml-3 font-bold text-xl text-secondary-900 dark:text-white">
                FloZap
              </span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/#features" className="text-secondary-700 dark:text-secondary-300 hover:text-primary-700 dark:hover:text-primary-500 font-medium">
              Features
            </Link>
            <Link to="/#testimonials" className="text-secondary-700 dark:text-secondary-300 hover:text-primary-700 dark:hover:text-primary-500 font-medium">
              Testimonials
            </Link>
            <Link to="/#faq" className="text-secondary-700 dark:text-secondary-300 hover:text-primary-700 dark:hover:text-primary-500 font-medium">
              FAQ
            </Link>
            <Link to="/#pricing" className="text-secondary-700 dark:text-secondary-300 hover:text-primary-700 dark:hover:text-primary-500 font-medium">
              Pricing
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <button onClick={toggleDarkMode} className="p-2 rounded-full text-secondary-500 hover:text-secondary-900 dark:hover:text-white">
              {isDarkMode ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </button>
            <Link to="/login">
              <Button variant="outline" size="md">
                Log in
              </Button>
            </Link>
            <Link to="/signup">
              <Button variant="primary" size="md">
                Sign up
              </Button>
            </Link>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md text-secondary-500 hover:text-secondary-900 dark:hover:text-white">
              {isMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isMenuOpen && <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-secondary-200 dark:border-secondary-800">
            <Link to="/#features" className="block px-3 py-2 rounded-md text-base font-medium text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800" onClick={() => setIsMenuOpen(false)}>
              Features
            </Link>
            <Link to="/#testimonials" className="block px-3 py-2 rounded-md text-base font-medium text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800" onClick={() => setIsMenuOpen(false)}>
              Testimonials
            </Link>
            <Link to="/#faq" className="block px-3 py-2 rounded-md text-base font-medium text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800" onClick={() => setIsMenuOpen(false)}>
              FAQ
            </Link>
            <Link to="/#pricing" className="block px-3 py-2 rounded-md text-base font-medium text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800" onClick={() => setIsMenuOpen(false)}>
              Pricing
            </Link>
            <div className="pt-4 flex flex-col space-y-2">
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                <Button variant="outline" fullWidth>
                  Log in
                </Button>
              </Link>
              <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                <Button variant="primary" fullWidth>
                  Sign up
                </Button>
              </Link>
            </div>
          </div>
        </div>}
    </nav>;
};