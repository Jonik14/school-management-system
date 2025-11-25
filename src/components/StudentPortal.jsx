// src/components/StudentPortal.jsx
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import StudentDashboardContent from './StudentDashboardContent';
import Notifications from './Notifications';
import NotificationSettings from './NotificationSettings';
import { useAuth } from '../context/AuthContext'; 
import { 
  faDashboard, 
  faBook, 
  faTasks,
  faChartBar,
  faCalendarAlt,
  faComments,
  faUser,
  faBars,
  faSignOutAlt,
  faBell,
  faSearch
} from '@fortawesome/free-solid-svg-icons';

const StudentPortal = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [stats, setStats] = useState({
    enrolledCourses: 6,
    assignmentsDue: 3,
    averageGrade: 'A-',
    attendance: '96%'
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        assignmentsDue: Math.max(0, prev.assignmentsDue + Math.floor(Math.random() * 2) - 1)
      }));
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: faDashboard },
    { id: 'courses', label: 'My Courses', icon: faBook },
    { id: 'assignments', label: 'Assignments', icon: faTasks },
    { id: 'grades', label: 'Grades', icon: faChartBar },
    { id: 'schedule', label: 'Schedule', icon: faCalendarAlt },
    { id: 'messages', label: 'Messages', icon: faComments },
    { id: 'notifications', label: 'Notifications', icon: faBell },
    { id: 'profile', label: 'Profile', icon: faUser }
  ];

  const todaysSchedule = [
    { time: '08:00 - 09:30', subject: 'Mathematics', teacher: 'Mr. Johnson', room: 'Room 201' },
    { time: '09:45 - 11:15', subject: 'Physics', teacher: 'Dr. Smith', room: 'Room 305' },
    { time: '11:30 - 13:00', subject: 'English Literature', teacher: 'Ms. Davis', room: 'Room 102' },
    { time: '14:00 - 15:30', subject: 'Computer Science', teacher: 'Mr. Chen', room: 'Lab 3' }
  ];

  const upcomingAssignments = [
    { 
      id: 1, 
      title: 'Algebra Quiz', 
      course: 'Mathematics', 
      dueDate: '2024-01-20', 
      status: 'Not Started',
      priority: 'high'
    },
    { 
      id: 2, 
      title: 'Physics Lab Report', 
      course: 'Physics', 
      dueDate: '2024-01-22', 
      status: 'In Progress',
      priority: 'medium'
    },
    { 
      id: 3, 
      title: 'Essay: Shakespeare', 
      course: 'English Literature', 
      dueDate: '2024-01-25', 
      status: 'Not Started',
      priority: 'medium'
    }
  ];

  const recentGrades = [
    { course: 'Mathematics', assignment: 'Calculus Test', grade: 'A', date: '2024-01-15' },
    { course: 'Physics', assignment: 'Quantum Mechanics Quiz', grade: 'B+', date: '2024-01-12' },
    { course: 'Computer Science', assignment: 'Python Project', grade: 'A-', date: '2024-01-10' }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getGradeColor = (grade) => {
    if (grade.includes('A')) return 'text-green-600 bg-green-50';
    if (grade.includes('B')) return 'text-blue-600 bg-blue-50';
    if (grade.includes('C')) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };
  const { logout, user } = useAuth();
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-indigo-800 text-white transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between p-4 border-b border-indigo-700">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-indigo-800 font-bold text-sm">S</span>
            </div>
            <span className="ml-3 text-xl font-bold">Student Portal</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md hover:bg-indigo-700"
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
                  ? 'bg-indigo-900 border-r-4 border-yellow-400' 
                  : 'hover:bg-indigo-700'
              }`}
            >
              <FontAwesomeIcon icon={item.icon} className="mr-3" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Student Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-indigo-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">{user?.avatar || 'S'}</span>
            </div>
            <div className="flex-1">
              <p className="font-medium">{user?.name || 'Student'}</p>
              <p className="text-indigo-200 text-sm">{user?.grade || 'Student'} • ID: {user?.studentId || 'N/A'}</p>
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
                  placeholder="Search courses, assignments..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-64"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="relative p-2 rounded-full hover:bg-gray-100">
                <Notifications />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
                 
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
           <StudentDashboardContent setActiveView={setActiveView} />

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

export default StudentPortal;