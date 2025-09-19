import { FiLogIn, FiLogOut, FiUser } from 'react-icons/fi';
import React, { useState, useContext, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AuthContext from '../context/AuthContext.jsx';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Function to determine if the link is active
  const isActive = (path) => {
    // Exclude home page from active state
    if (path === '/') return false;
    return location.pathname === path;
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
  };


  return (
    <div className='fixed top-0 w-full h-[75px] z-50 bg-slate-200 bg-opacity-90 backdrop-blur-lg border-b-2 border-blue-200 shadow-md'>
      <div className='max-w-[1640px] mx-auto flex justify-between items-center p-4'>

        {/* Logo and Title */}
        <Link to='/'>
          <div className="flex items-center">
            <img src='nxs.png' alt='nexus logo' className='h-[50px] ml-6 cursor-pointer' />
            <span className="ml-3 text-2xl font-bold text-blue-900">Sun Nexus Solutions</span>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="max-w-[640px] mx-[100px] flex space-x-[50px]">
          <Link 
            to="/" 
            className="font-bold p-2 text-gray-800 transition-all duration-300 hover:scale-110 hover:text-yellow-500"
          >
            Home
          </Link>
          <Link 
            to="/projects" 
            className={`font-bold p-2 transition-all duration-300 hover:scale-110 hover:text-yellow-500 ${
              isActive('/projects') 
                ? 'text-yellow-500 scale-110' 
                : 'text-gray-800'
            }`}
          >
            Projects
          </Link>
          <Link 
            to="/grow-with-us" 
            className={`font-bold p-2 transition-all duration-300 hover:scale-110 hover:text-yellow-500 ${
              isActive('/grow-with-us') 
                ? 'text-yellow-500 scale-110' 
                : 'text-gray-800'
            }`}
          >
            Grow with Us
          </Link>
          <Link 
            to="/about-us" 
            className={`font-bold p-2 transition-all duration-300 hover:scale-110 hover:text-yellow-500 ${
              isActive('/about-us') 
                ? 'text-yellow-500 scale-110' 
                : 'text-gray-800'
            }`}
          >
            About Us
          </Link>
        </div>

        <div className="flex items-center relative" ref={dropdownRef}>
          {user ? (
            <div>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="font-bold p-2 text-gray-800 transition-all duration-300 hover:scale-110 hover:text-yellow-500 flex items-center"
              >
                <FiUser className="h-6 w-6" />
              </button>
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-xl z-20">
                  <Link
                    to="/dashboard"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="font-bold p-2 text-gray-800 transition-all duration-300 hover:scale-110 hover:text-yellow-500 flex items-center"
            >
              <FiLogIn className="mr-2" /> Login
            </Link>
          )}
        </div>

      </div>
    </div>
  );
};

export default Navbar;