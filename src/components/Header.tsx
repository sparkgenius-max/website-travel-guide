import React, { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Globe className="h-8 w-8 text-blue-700" />
            <span className="text-xl font-bold text-gray-900">Escape Nomade</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-700 transition-colors duration-200">Home</a>
            <a href="#services" className="text-gray-700 hover:text-blue-700 transition-colors duration-200">Services</a>
            <a href="#destinations" className="text-gray-700 hover:text-blue-700 transition-colors duration-200">Destinations</a>
            <a href="#about" className="text-gray-700 hover:text-blue-700 transition-colors duration-200">About</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-700 transition-colors duration-200">Contact</a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex">
            <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition-colors duration-200 font-medium">
              Start Planning
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-blue-700 transition-colors duration-200">Home</a>
              <a href="#services" className="text-gray-700 hover:text-blue-700 transition-colors duration-200">Services</a>
              <a href="#destinations" className="text-gray-700 hover:text-blue-700 transition-colors duration-200">Destinations</a>
              <a href="#about" className="text-gray-700 hover:text-blue-700 transition-colors duration-200">About</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-700 transition-colors duration-200">Contact</a>
              <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition-colors duration-200 font-medium w-fit">
                Start Planning
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;