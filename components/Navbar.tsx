import React from 'react';
import { Menu, Bell, Search, ChevronDown, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  onMenuClick: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuClick, isDarkMode, toggleTheme }) => {
  return (
    <header className="sticky top-0 z-10 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm transition-colors duration-200">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        
        {/* Left: Mobile Menu & Search */}
        <div className="flex items-center flex-1">
          <button 
            onClick={onMenuClick}
            className="p-2 -ml-2 mr-2 text-gray-500 dark:text-gray-400 rounded-md lg:hidden hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="relative w-full max-w-md hidden sm:block">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="w-4 h-4 text-gray-400 dark:text-gray-500" />
            </div>
            <input
              type="text"
              className="block w-full py-2 pl-10 pr-3 text-sm text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:ring-primary focus:border-primary placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:bg-white dark:focus:bg-gray-600 transition-all"
              placeholder="Search analytics..."
            />
          </div>
        </div>

        {/* Right: Actions & Profile */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="p-2 text-gray-500 dark:text-gray-400 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none transition-colors"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Notifications */}
          <button className="relative p-2 text-gray-500 dark:text-gray-400 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none transition-colors">
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-800 animate-pulse"></span>
            <Bell className="w-5 h-5" />
          </button>
          
          {/* Profile Dropdown */}
          <div className="flex items-center pl-4 border-l border-gray-200 dark:border-gray-700">
            <button className="flex items-center space-x-3 focus:outline-none group">
              <img 
                className="w-8 h-8 rounded-full object-cover ring-2 ring-gray-100 dark:ring-gray-700 group-hover:ring-primary transition-all" 
                src="https://picsum.photos/100/100" 
                alt="User avatar" 
              />
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-200">Alex Morgan</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Admin</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400 dark:text-gray-500 hidden md:block" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;