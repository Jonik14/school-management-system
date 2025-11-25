// src/components/StaffPortal.jsx
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import StaffDashboardContent from './StaffDashboardContent'
import NotificationSettings from './NotificationSettings';
import Notifications from './Notifications';
import { useAuth } from '../context/AuthContext'; // Add this import
import { 
  faDashboard, 
  faUsers, 
  faBook, 
  faChartLine,
  faCalendarAlt,
  faComments,
  faCog,
  faBars,
  faSignOutAlt,
  faBell,
  faSearch
} from '@fortawesome/free-solid-svg-icons';

const StaffPortal = () => {
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [stats, setStats] = useState({
    totalStudents: 156,
    classesTeaching: 6,
    assignmentsPending: 12,
    attendanceRate: '94%'
  });

  

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        assignmentsPending: Math.max(0, prev.assignmentsPending + Math.floor(Math.random() * 2) - 1)
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: faDashboard },
    { id: 'classes', label: 'My Classes', icon: faUsers },
    { id: 'assignments', label: 'Assignments', icon: faBook },
    { id: 'attendance', label: 'Attendance', icon: faChartLine },
    { id: 'schedule', label: 'Schedule', icon: faCalendarAlt },
    { id: 'messages', label: 'Messages', icon: faComments },
    { id: 'notifications', label: 'Notifications', icon: faBell },
    { id: 'settings', label: 'Settings', icon: faCog }
  ];

  const todaysSchedule = [
    { time: '08:00 - 09:30', subject: 'Mathematics', class: 'Grade 10-A', room: 'Room 201' },
    { time: '09:45 - 11:15', subject: 'Advanced Math', class: 'Grade 11-B', room: 'Room 205' },
    { time: '11:30 - 13:00', subject: 'Mathematics', class: 'Grade 9-C', room: 'Room 201' },
    { time: '14:00 - 15:30', subject: 'Math Club', class: 'Elective', room: 'Room 210' }
  ];

  const recentAssignments = [
    { id: 1, title: 'Algebra Quiz', class: 'Grade 10-A', dueDate: '2024-01-20', submissions: 24, total: 28 },
    { id: 2, title: 'Calculus Homework', class: 'Grade 11-B', dueDate: '2024-01-22', submissions: 18, total: 22 },
    { id: 3, title: 'Geometry Project', class: 'Grade 9-C', dueDate: '2024-01-25', submissions: 5, total: 30 }
  ];
  const { logout, user } = useAuth();
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-green-800 text-white transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between p-4 border-b border-green-700">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-green-800 font-bold text-sm">S</span>
            </div>
            <span className="ml-3 text-xl font-bold">Staff Portal</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md hover:bg-green-700"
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
                  ? 'bg-green-900 border-r-4 border-yellow-400' 
                  : 'hover:bg-green-700'
              }`}
            >
              <FontAwesomeIcon icon={item.icon} className="mr-3" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Staff Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-green-700">
    <div className="flex items-center space-x-3">
      <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
        <span className="text-white font-bold">{user?.avatar || 'T'}</span>
      </div>
      <div className="flex-1">
        <p className="font-medium">{user?.name || 'Teacher'}</p>
        <p className="text-green-200 text-sm">{user?.subject || 'Teacher'}</p>
      </div>
    </div>
  </div>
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
                  placeholder="Search students, assignments..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 w-64"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
             <Notifications />
                    
              <button
              onClick={() => {
             // Add logout function from context
             logout();
         }}
              className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
  >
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
           <StaffDashboardContent setActiveView={setActiveView} />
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

export default StaffPortal;