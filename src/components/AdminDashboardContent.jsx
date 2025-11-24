// src/components/AdminDashboardContent.jsx
import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUsers, 
  faUserPlus, 
  faEnvelope,
  faCheckCircle,
  faTimesCircle,
  faClock,
  faGraduationCap,
  faChartLine
} from '@fortawesome/free-solid-svg-icons';

const AdminDashboardContent = ({ setActiveView }) => {
  const [stats, setStats] = useState({
    totalApplications: 0,
    pendingApplications: 0,
    newContacts: 0,
    totalStudents: 0,
    totalTeachers: 84,
    activeCourses: 16
  });
  const [recentApplications, setRecentApplications] = useState([]);
  const [recentContacts, setRecentContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [applications, contacts, students] = await Promise.all([
        apiService.getAdmissions(),
        apiService.getContacts(),
        apiService.getStudents()
      ]);

      const pendingApps = applications.filter(app => app.status === 'pending');
      const newContactsCount = contacts.filter(contact => contact.status === 'new').length;

      setStats(prev => ({
        ...prev,
        totalApplications: applications.length,
        pendingApplications: pendingApps.length,
        newContacts: newContactsCount,
        totalStudents: students.length
      }));

      setRecentApplications(applications.slice(0, 5));
      setRecentContacts(contacts.slice(0, 5));
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApplicationAction = async (applicationId, action) => {
    try {
      await apiService.updateAdmissionStatus(applicationId, action);
      loadDashboardData();
    } catch (error) {
      console.error('Failed to update application:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Keep the original stats grid but with real data */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faUsers} className="text-blue-600 text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalStudents}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faGraduationCap} className="text-green-600 text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Teachers</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalTeachers}</p>
            </div>
          </div>
        </div>

        <div 
          className="bg-white rounded-2xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition-shadow"
          onClick={() => setActiveView('admissions')}
        >
          <div className="flex items-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faUserPlus} className="text-yellow-600 text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Applications</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pendingApplications}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faChartLine} className="text-purple-600 text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Courses</p>
              <p className="text-2xl font-bold text-gray-900">{stats.activeCourses}</p>
            </div>
          </div>
        </div>
      </div>

      {/* New API-powered sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Applications */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Applications</h2>
            <button 
              className="text-blue-600 hover:text-blue-700 font-medium"
              onClick={() => setActiveView('admissions')}
            >
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {recentApplications.map((application) => (
              <div key={application.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">
                    {application.firstName} {application.lastName}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {application.program} • {application.grade}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(application.submittedAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                    {application.status}
                  </span>
                  {application.status === 'pending' && (
                    <div className="flex space-x-1">
                      <button
                        onClick={() => handleApplicationAction(application.id, 'approved')}
                        className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center hover:bg-green-200 transition-colors"
                        title="Approve"
                      >
                        <FontAwesomeIcon icon={faCheckCircle} className="text-sm" />
                      </button>
                      <button
                        onClick={() => handleApplicationAction(application.id, 'rejected')}
                        className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center hover:bg-red-200 transition-colors"
                        title="Reject"
                      >
                        <FontAwesomeIcon icon={faTimesCircle} className="text-sm" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {recentApplications.length === 0 && (
              <p className="text-gray-500 text-center py-4">No applications found</p>
            )}
          </div>
        </div>

        {/* Recent Messages */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Messages</h2>
            <button 
              className="text-blue-600 hover:text-blue-700 font-medium"
              onClick={() => setActiveView('messages')}
            >
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {recentContacts.map((contact) => (
              <div key={contact.id} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900">{contact.name}</h4>
                  <span className="text-xs text-gray-500">
                    {new Date(contact.submittedAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  <strong>Subject:</strong> {contact.subject}
                </p>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {contact.message}
                </p>
                <div className="flex justify-between items-center mt-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    contact.status === 'new' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {contact.status}
                  </span>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    Reply
                  </button>
                </div>
              </div>
            ))}
            {recentContacts.length === 0 && (
              <p className="text-gray-500 text-center py-4">No messages found</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions - Keep original but make functional */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            className="p-4 bg-blue-50 rounded-lg text-center hover:bg-blue-100 transition-colors duration-200"
            onClick={() => setActiveView('admissions')}
          >
            <FontAwesomeIcon icon={faUserPlus} className="text-blue-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">Manage Applications</p>
          </button>
          <button 
            className="p-4 bg-green-50 rounded-lg text-center hover:bg-green-100 transition-colors duration-200"
            onClick={() => setActiveView('students')}
          >
            <FontAwesomeIcon icon={faUsers} className="text-green-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">Student Management</p>
          </button>
          <button 
            className="p-4 bg-purple-50 rounded-lg text-center hover:bg-purple-100 transition-colors duration-200"
            onClick={() => setActiveView('messages')}
          >
            <FontAwesomeIcon icon={faEnvelope} className="text-purple-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">View Messages</p>
          </button>
          <button 
            className="p-4 bg-orange-50 rounded-lg text-center hover:bg-orange-100 transition-colors duration-200"
            onClick={() => setActiveView('analytics')}
          >
            <FontAwesomeIcon icon={faChartLine} className="text-orange-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">View Analytics</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardContent;