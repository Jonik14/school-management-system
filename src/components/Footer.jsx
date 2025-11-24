// src/components/Footer.jsx
import React from 'react';
import Heyday from '../assets/Heyday.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faMapMarkerAlt, 
  faPhone, 
  faEnvelope,
  faClock
} from '@fortawesome/free-solid-svg-icons';
import { 
  faFacebookF, 
  faTwitter, 
  faInstagram, 
  faLinkedinIn 
} from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Academic Programs', href: '#programs' },
    { name: 'Admissions', href: '#admissions' },
    { name: 'Contact Us', href: '#contact' },
    { name: 'Portal Login', href: '/admin' }
  ];

  const programs = [
    'Liberal Arts',
    'STEM Program',
    'Arts & Design',
    'Business Studies',
    'International Baccalaureate'
  ];

  const socialLinks = [
    { icon: faFacebookF, href: '#', color: 'hover:bg-blue-600', label: 'Facebook' },
    { icon: faTwitter, href: '#', color: 'hover:bg-blue-400', label: 'Twitter' },
    { icon: faInstagram, href: '#', color: 'hover:bg-pink-600', label: 'Instagram' },
    { icon: faLinkedinIn, href: '#', color: 'hover:bg-blue-800', label: 'LinkedIn' }
  ];

  const contactInfo = [
    {
      icon: faMapMarkerAlt,
      title: 'Visit Our Campus',
      details: ['11/13 Ayodele Akinyemi Street', 'Behind 47 Jemtok Street,', 'by Avenue bus stop', 'Ago Palaceway, Ago-Okota, Lagos'],
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: faPhone,
      title: 'Call Us',
      details: ['09091806072', '09043804018'],
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: faEnvelope,
      title: 'Email Us',
      details: ['admissions@heydaylegacyds.com', 'info@heydaylegacyds.com'],
      color: 'bg-purple-100 text-purple-600'
    },
     {
      icon: faClock,
      title: 'Operating Hours',
      details: ['Mon - Fri: 8:00 AM - 3:00 PM', 'Sat - Sun: Closed'],
      color: 'bg-yellow-100 text-yellow-600'
    }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="h-10 w-10 bg-white rounded-full border-2 flex items-center justify-center">
                <span className="text-white font-bold text-lg"><img src={Heyday} alt="Heyday Logo" /></span>
              </div>
              <span className="ml-3 text-xl font-bold text-yellow-600">Heyday Legacy <br /><span className="text-sm font-normal">Demonstration Schools</span></span>
              
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Empowering students with quality education and nurturing environment 
              to help them achieve their full potential and become responsible global citizens.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center transition-colors duration-200 ${social.color} text-white`}
                  aria-label={social.label}
                >
                  <FontAwesomeIcon icon={social.icon} className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-yellow-600">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  {link.href.startsWith('#') ? (
                    <button
                      onClick={() => scrollToSection(link.href.substring(1))}
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-left"
                    >
                      {link.name}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-yellow-600">Our Programs</h3>
            <ul className="space-y-3">
              {programs.map((program, index) => (
                <li key={index}>
                  <span className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer">
                    {program}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-yellow-600">Contact Info</h3>
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start">
                  <FontAwesomeIcon 
                    icon={info.icon} 
                    className={`${info.color.split(' ')[1]} mt-1 mr-3 flex-shrink-0`} 
                  />
                  <div>
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-gray-400">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Newsletter Signup */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold mb-3 text-yellow-600">NEWSLETTER</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-3 py-2 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm w-full"
                />
                <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-r-lg text-sm font-medium transition-colors duration-200 text-yellow-600">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Heyday Legacy Demonstration Schools. All rights reserved. <span className="ml-2 text-amber-500">Powered by Renaissance Garden Schools</span>
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;