// src/components/About.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import children from '../assets/children.jpg';
import { 
  faAward, 
  faUsers, 
  faGraduationCap, 
  faHeart 
} from '@fortawesome/free-solid-svg-icons';

const About = () => {
  const features = [
    {
      icon: faAward,
      title: 'Quality Education',
      description: 'Internationally recognized curriculum with modern teaching methodologies.'
    },
    {
      icon: faUsers,
      title: 'Expert Faculty',
      description: 'Highly qualified and experienced teachers dedicated to student success.'
    },
    {
      icon: faGraduationCap,
      title: 'Holistic Development',
      description: 'Focus on academic excellence, sports, arts, and character building.'
    },
    {
      icon: faHeart,
      title: 'Caring Environment',
      description: 'Safe and supportive atmosphere that nurtures every student\'s potential.'
    }
  ];

  const timeline = [
    {
      year: '2006',
      title: 'Foundation',
      description: 'Our school was established with a vision to provide quality education and excellence. We believe in nurturing young minds and fostering a love for learning.',
      icon: '🏛️'
    },
    {
      year: '2008',
      title: 'First Graduating Class',
      description: 'We celebrated our first batch of graduates who achieved remarkable success in their exams. Their accomplishments set a high standard for future students.',
      icon: '🚀'
    },
    {
      year: '2012',
      title: 'New Facility Building',
      description: 'Expanded our facilities with a new state-of-the-art building and science labs. We are committed to providing the best resources for our students.',
      icon: '🌍'
    },
    {
      year: '2018',
      title: 'Digital Transformation',
      description: 'Implemented comprehensive digital learning platforms and remote education capabilities. We embraced technology to enhance the learning experience and ensure continuity during challenging times.',
      icon: '💻'
    },
    {
      year: '2022',
      title: 'Excellence Recognition',
      description: 'Awarded as the top-performing school in the region for academic achievements. This recognition reflects our dedication to excellence and the hard work of our students and staff.',
      icon: '🎖️'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-yellow-600 mb-4">
            About Our Institution
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            For over 25 years, we have been committed to providing exceptional education 
            that prepares students for success in a rapidly changing world.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* About Content */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Building Brighter Futures Since 2006
            </h3>
            <p className="text-gray-600 mb-6">
              Our school was founded with a vision to create an educational environment 
              where every student can discover their passions, develop critical thinking 
              skills, and build a strong foundation for lifelong learning.
            </p>
            <p className="text-gray-600 mb-8">
              We believe in nurturing not just academic excellence but also character, 
              creativity, and social responsibility. Our diverse community celebrates 
              individuality while fostering a sense of global citizenship.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">18+</div>
                <div className="text-sm text-gray-600">Years of Excellence</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-2xl font-bold text-green-600">50+</div>
                <div className="text-sm text-gray-600">Programs Offered</div>
              </div>
            </div>
          </div>

          {/* About Image */}
          <div className="relative">
            <img
              src={children}
              alt="School campus"
              className="rounded-2xl shadow-xl w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-6 rounded-2xl shadow-lg">
              <div className="text-2xl font-bold">98%</div>
              <div className="text-sm">Graduation Rate</div>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-yellow-600 mb-4">
              Our Journey Through Time
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Milestones that shaped our institution and defined our commitment to excellence.
            </p>
          </div>

          <div className="relative">
            {/* Main Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-200 h-full hidden lg:block"></div>
            
            {/* Timeline Items */}
            <div className="space-y-8 lg:space-y-4">
              {timeline.map((item, index) => (
                <div 
                  key={index}
                  className={`relative flex flex-col lg:flex-row items-start lg:items-center ${
                    index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Section - Reduced spacing */}
                  <div className={`lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-6' : 'lg:pl-6'} mb-4 lg:mb-0`}>
                    <div className={`bg-white p-4 rounded-xl shadow-md border-l-4 ${
                      index === 0 ? 'border-green-500' :
                      index === 1 ? 'border-blue-500' :
                      index === 2 ? 'border-purple-500' :
                      index === 3 ? 'border-orange-500' :
                      'border-red-500'
                    }`}>
                      <div className="flex items-center mb-2">
                        <div className="text-xl mr-2">{item.icon}</div>
                        <h4 className="text-lg font-bold text-gray-900">{item.title}</h4>
                      </div>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>

                  {/* Timeline Node */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-blue-600 rounded-full border-4 border-white shadow z-10 hidden lg:flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>

                  {/* Year Section - Reduced spacing */}
                  <div className={`lg:w-4/12 flex justify-center ${index % 2 === 0 ? 'lg:pr-4' : 'lg:pl-4'} mb-2 lg:mb-0`}>
                    <div className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow">
                      <span className="font-bold">{item.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center p-6 bg-gray-50 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon 
                  icon={feature.icon} 
                  className="text-blue-600 text-xl" 
                />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                {feature.title}
              </h4>
              <p className="text-gray-600 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;