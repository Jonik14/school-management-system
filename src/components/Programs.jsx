// src/components/Programs.jsx
import React from 'react';

const Programs = () => {
  const programs = [
    {
      icon: '🧸',
      title: 'Playgroup 2-3 Years',
      description: 'Foundational learning through play-based activities. ',
      duration: '4 Years',
      age: '15-18 Years',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: '👶',
      title: 'Nursery 3-4 Years',
      description: 'Introduction to basic scientific concepts and exploration.',
      duration: '4 Years',
      age: '14-18 Years',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: '📚',
      title: 'Primary 4-12 Years',
      description: 'Creative arts, languages, and fundamental academics.',
      duration: '4 Years',
      age: '13-18 Years',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      icon: '🎓',
      title: 'Secondary 12-18 Years',
      description: 'Comprehensive curriculum with focus on critical thinking and career readiness.',
      duration: '4 Years',
      age: '16-18 Years',
      color: 'bg-orange-100 text-orange-600'
    },
  
  ];

  const extracurricular = [
    { icon: '🎵', name: 'Music & Band' },
    { icon: '⚽', name: 'Sports & Athletics' },
    { icon: '🎭', name: 'Visual Arts' },
    { icon: '🧪', name: 'Science Club' }
  ];

  return (
    <section id="programs" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-yellow-600 mb-4">
            Academic Programs
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our diverse range of academic programs designed to nurture 
            individual talents and prepare students for future success.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {programs.map((program, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              <div className="p-6">
                <div className={`w-14 h-14 rounded-xl ${program.color} flex items-center justify-center mb-4 text-2xl`}>
                  {program.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {program.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {program.description}
                </p>
                <div className="flex justify-between text-sm text-gray-500">
                  <span className="flex items-center">
                    <span className="mr-1">📅</span>
                    {program.duration}
                  </span>
                  <span className="flex items-center">
                    <span className="mr-1">👥</span>
                    {program.age}
                  </span>
                </div>
              </div>
              <div className="px-6 py-4 bg-gray-50 border-t">
                <button className="w-full text-center text-yellow-600 font-semibold hover:text-gray-600 transition-colors duration-200">
                  <a href="#">Learn More →</a>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Extracurricular Activities */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-yellow-600 mb-4">
              Extracurricular Activities
            </h3>
            <p className="text-gray-600">
              Beyond academics, we offer a wide range of activities to develop 
              well-rounded individuals.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {extracurricular.map((activity, index) => (
              <div key={index} className="text-center p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors duration-200">
                <div className="text-2xl mb-3">{activity.icon}</div>
                <div className="font-medium text-gray-900">{activity.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;