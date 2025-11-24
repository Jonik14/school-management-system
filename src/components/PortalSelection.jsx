// src/components/PortalSelection.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUserShield, 
  faChalkboardTeacher, 
  faUserGraduate,
  faUsers,
  faArrowLeft
} from '@fortawesome/free-solid-svg-icons';

const PortalSelection = () => {
  const portalOptions = [
    {
      id: 'admin',
      title: 'Admin Portal',
      description: 'Full system administration, user management, and analytics',
      icon: faUserShield,
      color: 'bg-red-500 hover:bg-red-600',
      path: '/admin',
      features: ['User Management', 'System Analytics', 'Settings']
    },
    {
      id: 'staff',
      title: 'Staff Portal',
      description: 'Class management, attendance, grading, and communication',
      icon: faChalkboardTeacher,
      color: 'bg-blue-500 hover:bg-blue-600',
      path: '/staff',
      features: ['Class Management', 'Grading', 'Attendance']
    },
    {
      id: 'student',
      title: 'Student Portal',
      description: 'Course materials, assignments, grades, and schedule',
      icon: faUserGraduate,
      color: 'bg-green-500 hover:bg-green-600',
      path: '/student',
      features: ['Courses', 'Assignments', 'Grades']
    },
    {
      id: 'parent',
      title: 'Parent Portal',
      description: 'Monitor student progress, fees, and communicate with teachers',
      icon: faUsers,
      color: 'bg-purple-500 hover:bg-purple-600',
      path: '/parent',
      features: ['Progress Tracking', 'Fee Management', 'Communication']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <a 
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
            Back to Home
          </a>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            School Portal Access
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select your role to access the appropriate portal with tailored features and tools.
          </p>
        </div>

        {/* Portal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
          {portalOptions.map((portal) => (
            <div 
              key={portal.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              {/* Card Header */}
              <div className={`${portal.color} p-6 text-white`}>
                <div className="flex items-center justify-between">
                  <FontAwesomeIcon icon={portal.icon} className="text-3xl" />
                  <span className="text-sm font-semibold bg-white bg-opacity-20 px-3 py-1 rounded-full">
                    {portal.id.toUpperCase()}
                  </span>
                </div>
                <h3 className="text-xl font-bold mt-4">{portal.title}</h3>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <p className="text-gray-600 mb-6">
                  {portal.description}
                </p>
                
                {/* Features List */}
                <div className="space-y-2 mb-6">
                  {portal.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <a
                  href={portal.path}
                  className={`block w-full ${portal.color} text-white text-center font-semibold py-3 px-4 rounded-lg transition-colors duration-200`}
                >
                  Access Portal
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Security Notice */}
        <div className="mt-12 bg-yellow-50 border border-yellow-200 rounded-2xl p-6 max-w-4xl mx-auto">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-yellow-600 font-bold">!</span>
              </div>
            </div>
            <div className="ml-4">
              <h4 className="text-lg font-semibold text-yellow-800">Secure Access</h4>
              <p className="text-yellow-700 mt-1">
                Each portal requires appropriate credentials. Please ensure you're accessing the correct portal for your role.
                Unauthorized access is prohibited.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortalSelection;