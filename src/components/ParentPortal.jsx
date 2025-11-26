// src/components/ParentPortal.jsx
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import NotificationSettings from './NotificationSettings';
import Notifications from './Notifications';
import ParentDashboardContent from './ParentDashboardContent';
import { useAuth } from '../context/AuthContext'; // Add this import
import { 
  faDashboard, 
  faUserGraduate,
  faChartLine,
  faMoneyBill,
  faComments,
  faCalendarAlt,
  faCog,
  faBars,
  faSignOutAlt,
  faBell,
  faSearch,
  faEye
} from '@fortawesome/free-solid-svg-icons';

const ParentPortal = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedChild, setSelectedChild] = useState(0);
  const [stats, setStats] = useState({
    childrenCount: 2,
    attendanceRate: '95%',
    averageGrade: 'B+',
    feeStatus: 'Paid'
  });

  const children = [
    {
      id: 1,
      name: 'Emma Smith',
      grade: 'Grade 11',
      studentId: 'S2024001',
      avatar: 'ES'
    },
    {
      id: 2,
      name: 'Noah Smith',
      grade: 'Grade 8',
      studentId: 'S2024002',
      avatar: 'NS'
    }
  ];

  const currentChild = children[selectedChild];

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        attendanceRate: `${95 + Math.floor(Math.random() * 3)}%`
      }));
    }, 20000);

    return () => clearInterval(interval);
  }, []);

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: faDashboard },
    { id: 'progress', label: 'Academic Progress', icon: faChartLine },
    { id: 'attendance', label: 'Attendance', icon: faUserGraduate },
    { id: 'fees', label: 'Fee Management', icon: faMoneyBill },
    { id: 'schedule', label: 'School Calendar', icon: faCalendarAlt },
    { id: 'notifications', label: 'Notifications', icon: faBell },
    { id: 'messages', label: 'Communication', icon: faComments },
    { id: 'settings', label: 'Settings', icon: faCog }
  ];

  const recentGrades = [
    { subject: 'Mathematics', grade: 'A-', date: '2024-01-15', teacher: 'Mr. Johnson' },
    { subject: 'Physics', grade: 'B+', date: '2024-01-12', teacher: 'Dr. Smith' },
    { subject: 'English Literature', grade: 'A', date: '2024-01-10', teacher: 'Ms. Davis' },
    { subject: 'Computer Science', grade: 'A-', date: '2024-01-08', teacher: 'Mr. Chen' }
  ];

  const attendanceSummary = [
    { month: 'January', present: 18, absent: 2, late: 1 },
    { month: 'December', present: 22, absent: 0, late: 0 },
    { month: 'November', present: 20, absent: 1, late: 2 }
  ];

  const upcomingEvents = [
    { date: '2024-01-25', event: 'Parent-Teacher Conference', time: '14:00 - 16:00' },
    { date: '2024-02-01', event: 'Science Fair', time: '09:00 - 15:00' },
    { date: '2024-02-15', event: 'Sports Day', time: '08:00 - 17:00' },
    { date: '2024-03-01', event: 'Term End Exams Begin', time: 'All Day' }
  ];

  const feePayments = [
    { description: 'Tuition Fee - Term 1', amount: 1200, dueDate: '2024-01-31', status: 'Paid' },
    { description: 'Transport Fee', amount: 300, dueDate: '2024-02-15', status: 'Pending' },
    { description: 'Lab Fees', amount: 150, dueDate: '2024-02-28', status: 'Pending' }
  ];

  const getGradeColor = (grade) => {
    if (grade.includes('A')) return 'text-green-600 bg-green-50';
    if (grade.includes('B')) return 'text-blue-600 bg-blue-50';
    if (grade.includes('C')) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getStatusColor = (status) => {
    return status === 'Paid' 
      ? 'bg-green-100 text-green-800'
      : 'bg-yellow-100 text-yellow-800';
  };
  const { logout, user } = useAuth();
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-purple-800 text-white transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between p-4 border-b border-purple-700">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-purple-800 font-bold text-sm">P</span>
            </div>
            <span className="ml-3 text-xl font-bold">Parent Portal</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md hover:bg-purple-700"
          >
            <FontAwesomeIcon icon={faBars} />
          </button>
        </div>

        {/* Child Selector */}
        <div className="p-4 border-b border-purple-700">
          <label className="block text-sm font-medium text-purple-200 mb-2">
            Viewing Child:
          </label>
          <select
            value={selectedChild}
            onChange={(e) => setSelectedChild(parseInt(e.target.value))}
            className="w-full bg-purple-700 border border-purple-600 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            {children.map((child, index) => (
              <option key={child.id} value={index}>
                {child.name} - {child.grade}
              </option>
            ))}
          </select>
        </div>

        <nav className="mt-4">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex items-center w-full px-6 py-3 text-left transition-colors duration-200 ${
                activeView === item.id 
                  ? 'bg-purple-900 border-r-4 border-yellow-400' 
                  : 'hover:bg-purple-700'
              }`}
            >
              <FontAwesomeIcon icon={item.icon} className="mr-3" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Parent Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-purple-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">{user?.avatar || 'P'}</span>
            </div>
            <div className="flex-1">
              <p className="font-medium">{user?.name || 'Parent'}</p>
              <p className="text-purple-200 text-sm">Guardian</p>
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
              
              <div className="ml-4 lg:ml-0">
                <h1 className="text-xl font-semibold text-gray-900">
                  Monitoring: <span className="text-purple-600">{currentChild.name}</span>
                </h1>
                <p className="text-sm text-gray-600">{currentChild.grade} • ID: {currentChild.studentId}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="relative p-2 rounded-full hover:bg-gray-100">
               <Notifications />
                
              </button>
              
              <button
           onClick={logout}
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
             <ParentDashboardContent setActiveView={setActiveView} />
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

export default ParentPortal;