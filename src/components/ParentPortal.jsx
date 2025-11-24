// src/components/ParentPortal.jsx
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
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
                <FontAwesomeIcon icon={faBell} className="text-gray-600" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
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
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Parent Dashboard</h1>
                <div className="text-sm text-gray-600">
                  Monitoring academic progress and school activities
                </div>
              </div>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FontAwesomeIcon icon={faUserGraduate} className="text-blue-600 text-xl" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Children</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.childrenCount}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <FontAwesomeIcon icon={faChartLine} className="text-green-600 text-xl" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Attendance Rate</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.attendanceRate}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <FontAwesomeIcon icon={faEye} className="text-purple-600 text-xl" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Average Grade</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.averageGrade}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <FontAwesomeIcon icon={faMoneyBill} className="text-yellow-600 text-xl" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">Fee Status</p>
                      <p className="text-2xl font-bold text-gray-900">{stats.feeStatus}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Grades */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Recent Academic Performance</h2>
                    <button className="text-purple-600 hover:text-purple-700 font-medium">
                      View Details
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {recentGrades.map((grade, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{grade.subject}</h4>
                          <p className="text-sm text-gray-600">{grade.teacher} • {grade.date}</p>
                        </div>
                        <div className={`px-3 py-2 rounded-lg font-bold ${getGradeColor(grade.grade)}`}>
                          {grade.grade}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Upcoming Events */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Upcoming School Events</h2>
                    <button className="text-purple-600 hover:text-purple-700 font-medium">
                      View Calendar
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {upcomingEvents.map((event, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-purple-50 transition-colors duration-200">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{event.event}</h4>
                          <p className="text-sm text-gray-600">{event.time}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">
                            {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </p>
                          <span className="text-xs text-purple-600 bg-purple-100 px-2 py-1 rounded-full">
                            School Event
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Fee Payments */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Fee Payments</h2>
                  
                  <div className="space-y-4">
                    {feePayments.map((fee, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{fee.description}</h4>
                          <p className="text-sm text-gray-600">Due: {fee.dueDate}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-900">${fee.amount}</p>
                          <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(fee.status)}`}>
                            {fee.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <button className="w-full mt-4 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors duration-200 font-semibold">
                    Pay Fees Online
                  </button>
                </div>

                {/* Attendance Summary */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Attendance Summary</h2>
                  
                  <div className="space-y-4">
                    {attendanceSummary.map((month, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="font-semibold text-gray-900">{month.month}</h4>
                          <span className="text-sm text-gray-600">
                            {((month.present / (month.present + month.absent + month.late)) * 100).toFixed(1)}%
                          </span>
                        </div>
                        <div className="flex space-x-2 text-xs">
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                            Present: {month.present}
                          </span>
                          <span className="bg-red-100 text-red-800 px-2 py-1 rounded">
                            Absent: {month.absent}
                          </span>
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                            Late: {month.late}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <button className="p-4 bg-blue-50 rounded-lg text-center hover:bg-blue-100 transition-colors duration-200">
                    <FontAwesomeIcon icon={faComments} className="text-blue-600 text-xl mb-2" />
                    <p className="font-medium text-gray-900">Message Teacher</p>
                  </button>
                  <button className="p-4 bg-green-50 rounded-lg text-center hover:bg-green-100 transition-colors duration-200">
                    <FontAwesomeIcon icon={faCalendarAlt} className="text-green-600 text-xl mb-2" />
                    <p className="font-medium text-gray-900">Schedule Meeting</p>
                  </button>
                  <button className="p-4 bg-purple-50 rounded-lg text-center hover:bg-purple-100 transition-colors duration-200">
                    <FontAwesomeIcon icon={faMoneyBill} className="text-purple-600 text-xl mb-2" />
                    <p className="font-medium text-gray-900">Pay Fees</p>
                  </button>
                  <button className="p-4 bg-orange-50 rounded-lg text-center hover:bg-orange-100 transition-colors duration-200">
                    <FontAwesomeIcon icon={faEye} className="text-orange-600 text-xl mb-2" />
                    <p className="font-medium text-gray-900">View Report Card</p>
                  </button>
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
              <h2 className="text-2xl font-bold text-gray-900 mb-2 capitalize">{activeView}</h2>
              <p className="text-gray-600 mb-6">
                The {activeView} section is under development. This will include comprehensive tools for monitoring your child's {activeView}.
              </p>
              <div className="flex justify-center space-x-4">
                <button 
                  onClick={() => setActiveView('dashboard')}
                  className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors duration-200"
                >
                  Back to Dashboard
                </button>
                <button
                 onClick={logout}
               className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200">
           <FontAwesomeIcon icon={faSignOutAlt} className="mr-2" />
           Logout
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

export default ParentPortal;