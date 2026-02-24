// Responsive Navbar - Day 12 Mobile First
import { useState } from 'react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <span className="text-2xl">💼</span>
            <span className="text-lg sm:text-xl font-bold text-primary-600">Kerala Jobs</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Home</a>
            <a href="#jobs" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Jobs</a>
            <a href="#companies" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Companies</a>
            <a href="#about" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">About</a>
          </div>

          {/* Desktop CTA */}
          <button className="hidden md:block px-4 lg:px-6 py-2 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-all">
            Sign In
          </button>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-primary-600 font-medium px-2 py-2 rounded-lg hover:bg-gray-50">Home</a>
              <a href="#jobs" className="text-gray-700 hover:text-primary-600 font-medium px-2 py-2 rounded-lg hover:bg-gray-50">Jobs</a>
              <a href="#companies" className="text-gray-700 hover:text-primary-600 font-medium px-2 py-2 rounded-lg hover:bg-gray-50">Companies</a>
              <a href="#about" className="text-gray-700 hover:text-primary-600 font-medium px-2 py-2 rounded-lg hover:bg-gray-50">About</a>
              <button className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700">Sign In</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
