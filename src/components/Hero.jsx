// src/components/Hero.js
import React from 'react';
import Heyday from '../assets/Heyday.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faPlayCircle } from '@fortawesome/free-solid-svg-icons';

const Hero = ({ scrollToSection }) => {
  return (
    <section id="home" className="pt-20 bg-gradient-to-br from-gray-600 to-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
             Heyday Legacy Demonstration Schools<br />
              <span className="text-amber-400 block text-2xl italic">Passion for Worldclass Excellence...</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-50 max-w-2xl">
              Empowering students with quality education, modern facilities, and 
              a nurturing environment to help them achieve their full potential 
              and become responsible global citizens.
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => scrollToSection('admissions')}
                className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-200 transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
              >
                Apply Now
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </button>
              
              <button className="inline-flex items-center px-8 py-4 bg-white text-gray-800 font-semibold rounded-lg border-2 border-gray-200 hover:border-blue-300 hover:bg-gray-50 transition-all duration-200 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
                <FontAwesomeIcon icon={faPlayCircle} className="mr-2 text-blue-600" />
                Watch Video
              </button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-8 max-w-md mx-auto lg:mx-0">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-600">2,000+</div>
                <div className="text-sm text-gray-100 mt-1">Students</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-600">150+</div>
                <div className="text-sm text-gray-100 mt-1">Faculty</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-yellow-600">98%</div>
                <div className="text-sm text-gray-100 mt-1">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative z-10 bg-white rounded-2xl shadow-2xl p-2 transform rotate-2 hover:rotate-0 transition-transform duration-300">
              <img
                src={Heyday}
                alt="Students learning"
                className="rounded-xl w-full h-64 md:h-80 lg:h-96 object-contain"
              />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;