import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../services/services';

const Navbar = ({ user }) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/dashboard" className="font-bold text-xl">
              SmartStay HRS
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {user && (
              <>
                <Link to="/rooms" className="hover:text-blue-200 transition">
                  Rooms
                </Link>
                <Link to="/guests" className="hover:text-blue-200 transition">
                  Guests
                </Link>
                <Link to="/reservations" className="hover:text-blue-200 transition">
                  Reservations
                </Link>
                <Link to="/payments" className="hover:text-blue-200 transition">
                  Payments
                </Link>
                <Link to="/reports" className="hover:text-blue-200 transition">
                  Reports
                </Link>
                <span className="text-sm">{user.Username}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-blue-200 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {user && (
                <>
                  <Link
                    to="/rooms"
                    className="block px-3 py-2 text-base font-medium hover:text-blue-200 transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Rooms
                  </Link>
                  <Link
                    to="/guests"
                    className="block px-3 py-2 text-base font-medium hover:text-blue-200 transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Guests
                  </Link>
                  <Link
                    to="/reservations"
                    className="block px-3 py-2 text-base font-medium hover:text-blue-200 transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Reservations
                  </Link>
                  <Link
                    to="/payments"
                    className="block px-3 py-2 text-base font-medium hover:text-blue-200 transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Payments
                  </Link>
                  <Link
                    to="/reports"
                    className="block px-3 py-2 text-base font-medium hover:text-blue-200 transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Reports
                  </Link>
                  <div className="px-3 py-2 text-sm">{user.Username}</div>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 bg-red-600 hover:bg-red-700 rounded transition"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;