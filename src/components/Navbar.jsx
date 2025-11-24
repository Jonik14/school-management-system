// src/components/Navbar.js
import React, { useState } from 'react';
import Heyday from '../assets/Heyday.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHome, 
  faInfoCircle, 
  faGraduationCap, 
  faUserPlus, 
  faSignInAlt, 
  faEnvelope,
  faBars,
  faTimes
} from '@fortawesome/free-solid-svg-icons';

const Navbar = ({ activeSection, scrollToSection }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: faHome },
    { id: 'about', label: 'About', icon: faInfoCircle },
    { id: 'programs', label: 'Programs', icon: faGraduationCap },
    { id: 'admissions', label: 'Admissions', icon: faUserPlus },
    { id: 'contact', label: 'Contact', icon: faEnvelope }
  ];

  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="h-10 w-10 bg-white rounded-full border-2 flex items-center justify-center">
                <span className="text-white font-bold text-lg"><a href="/"><img src={Heyday} alt="Heyday Logo" /></a></span>
              </div>
              <span className="ml-3 text-xl font-bold text-gray-800">
                Heyday Legacy <br /><span className="text-sm font-normal text-yellow-600">Demonstration Schools</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  activeSection === item.id
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-yellow-600 hover:text-blue-600 hover:bg-gray-100 hover:border-b-2'
                }`}
              >
                <FontAwesomeIcon icon={item.icon} className="mr-2" />
                {item.label}
              </button>
            ))}
            
            {/* Portal Link */}
            <a
                  href="/portal"
                  className="flex items-center px-4 py-2 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
>
                 <FontAwesomeIcon icon={faSignInAlt} className="mr-2" />
                     Portal
             </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              <FontAwesomeIcon 
                icon={isMobileMenuOpen ? faTimes : faBars} 
                className="h-6 w-6"
              />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                    activeSection === item.id
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-gray-100'
                  }`}
                >
                  <FontAwesomeIcon icon={item.icon} className="mr-3" />
                  {item.label}
                </button>
              ))}
              <a
                  href="/portal"
                  className="flex items-center px-4 py-2 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
>
                 <FontAwesomeIcon icon={faSignInAlt} className="mr-2" />
                     Portal
             </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;