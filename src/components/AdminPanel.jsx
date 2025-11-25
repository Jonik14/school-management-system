// src/components/AdminPanel.jsx
import React, { useState, useEffect } from 'react';
import AdminDashboardContent from './AdminDashboardContent';
import NotificationSettings from './NotificationSettings';
import Notifications from './Notifications';
import { useAuth } from '../context/AuthContext'; // Add this import
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faDashboard, 
  faUsers, 
  faGraduationCap, 
  faUserPlus,
  faChartLine,
  faCog,
  faBars,
  faSignOutAlt,
  faBell,
  faSearch
} from '@fortawesome/free-solid-svg-icons';

const AdminPanel = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [stats, setStats] = useState({
    totalStudents: 1247,
    totalTeachers: 84,
    pendingApplications: 23,
    activeCourses: 16
  });
 const { logout, user } = useAuth();

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        pendingApplications: Math.max(0, prev.pendingApplications + Math.floor(Math.random() * 3) - 1)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: faDashboard },
    { id: 'students', label: 'Students', icon: faUsers },
    { id: 'teachers', label: 'Teachers', icon: faGraduationCap },
    { id: 'admissions', label: 'Admissions', icon: faUserPlus },
    { id: 'analytics', label: 'Analytics', icon: faChartLine },
    { id: 'notifications', label: 'Notifications', icon: faBell },
    { id: 'settings', label: 'Settings', icon: faCog }
  ];

  const recentApplications = [
    { id: 1, name: 'John Smith', program: 'STEM', date: '2024-01-15', status: 'Pending' },
    { id: 2, name: 'Sarah Johnson', program: 'Arts', date: '2024-01-14', status: 'Approved' },
    { id: 3, name: 'Mike Chen', program: 'Business', date: '2024-01-14', status: 'Pending' },
    { id: 4, name: 'Emily Davis', program: 'Liberal Arts', date: '2024-01-13', status: 'Rejected' }
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-blue-800 text-white transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between p-4 border-b border-blue-700">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-blue-800 font-bold text-sm">E</span>
            </div>
            <span className="ml-3 text-xl font-bold">EduManage</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md hover:bg-blue-700"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>

        <nav className="mt-8">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex items-center w-full px-6 py-3 text-left transition-colors duration-200 ${
                activeView === item.id 
                  ? 'bg-blue-900 border-r-4 border-yellow-400' 
                  : 'hover:bg-blue-700'
              }`}
            >
              <FontAwesomeIcon icon={item.icon} className="mr-3" />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
       {activeView === 'notifications' && (
  <NotificationSettings />
)}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation */}
        <header className="bg-white shadow-sm z-40">
         
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center">
              <button 
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md hover:bg-gray-100"
              >
                <FontAwesomeIcon icon={faBars} />
              </button>
              
              <div className="relative ml-4 lg:ml-0">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                  <FontAwesomeIcon icon={faSearch} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Notifications />
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">{user?.avatar || 'A'}</span>
                </div>
                <p className="text-gray-700 font-medium">{user?.name || 'Admin User'}</p>
                <p className="text-blue-200 text-sm capitalize">{user?.role || 'Administrator'}</p>
              </div>
              
             <button
            onClick={() => {
             // Add logout function from context
             logout();
         }}
         className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200">
         <FontAwesomeIcon icon={faSignOutAlt} className="mr-2" />
          Logout
         </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Dashboard View */}
          {activeView === 'dashboard' && (
            <div className="space-y-6">
               <AdminDashboardContent setActiveView={setActiveView} />
              
              {/* Stats Grid */}
              

              {/* Recent Applications */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900">Recent Applications</h2>
                  <button className="text-blue-600 hover:text-blue-700 font-medium">
                    View All
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Name</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Program</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Date</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentApplications.map((app) => (
                        <tr key={app.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">{app.name}</td>
                          <td className="py-3 px-4">{app.program}</td>
                          <td className="py-3 px-4">{app.date}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              app.status === 'Approved' ? 'bg-green-100 text-green-800' :
                              app.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {app.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                              Review
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Other Views Placeholder */}
          {activeView !== 'dashboard' && (
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={navigationItems.find(item => item.id === activeView)?.icon || faDashboard} className="text-gray-400 text-xl" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2 capitalize">{activeView} View</h2>
              <p className="text-gray-600">
                {activeView} management section is under development. 
                This will include comprehensive tools for managing {activeView}.
              </p>
              <div className="mt-6">
                <button 
                  onClick={() => setActiveView('dashboard')}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default AdminPanel;