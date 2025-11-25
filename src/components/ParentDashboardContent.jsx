// src/components/ParentDashboardContent.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUserGraduate,
  faChartLine,
  faMoneyBill,
  faComments,
  faCalendarAlt,
  faCog,
  faArrowUp,
  faArrowDown,
  faMinus,
  faBell,
  faEnvelope
} from '@fortawesome/free-solid-svg-icons';

const ParentDashboardContent = ({ setActiveView }) => {
  const [stats, setStats] = useState({
    childrenCount: 0,
    attendanceRate: '0%',
    averageGrade: 'N/A',
    feeStatus: 'N/A'
  });
  const [children, setChildren] = useState([]);
  const [selectedChild, setSelectedChild] = useState(0);
  const [childProgress, setChildProgress] = useState([]);
  const [recentGrades, setRecentGrades] = useState([]);
  const [attendanceSummary, setAttendanceSummary] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [feePayments, setFeePayments] = useState([]);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadParentData();
    }
  }, [user]);

  const loadParentData = async () => {
    try {
      // In a real app, we'd have specific endpoints for parent data
      const [students, grades, progress, events, fees, messages] = await Promise.all([
        // Mock children data - in real app, this would be API call to get parent's children
        new Promise(resolve => setTimeout(() => resolve([
          { 
            id: 3, 
            name: 'Emma Smith', 
            grade: 'Grade 11', 
            studentId: 'S2024001', 
            avatar: 'ES',
            attendance: '96%'
          },
          { 
            id: 4, 
            name: 'Noah Smith', 
            grade: 'Grade 8', 
            studentId: 'S2024002', 
            avatar: 'NS',
            attendance: '92%'
          }
        ]), 500)),
        apiService.getGrades(3), // Using student ID 3 for demo
        // Mock progress data
        new Promise(resolve => setTimeout(() => resolve([
          { subject: 'Mathematics', currentGrade: 'A-', trend: 'improving' },
          { subject: 'Physics', currentGrade: 'B+', trend: 'stable' },
          { subject: 'English Literature', currentGrade: 'A', trend: 'improving' },
          { subject: 'Computer Science', currentGrade: 'A-', trend: 'stable' }
        ]), 500)),
        // Mock events data
        new Promise(resolve => setTimeout(() => resolve([
          { date: '2024-01-25', event: 'Parent-Teacher Conference', time: '14:00 - 16:00', type: 'meeting' },
          { date: '2024-02-01', event: 'Science Fair', time: '09:00 - 15:00', type: 'event' },
          { date: '2024-02-15', event: 'Sports Day', time: '08:00 - 17:00', type: 'event' },
          { date: '2024-03-01', event: 'Term End Exams Begin', time: 'All Day', type: 'academic' }
        ]), 500)),
        // Mock fee payments
        new Promise(resolve => setTimeout(() => resolve([
          { description: 'Tuition Fee - Term 1', amount: 1200, dueDate: '2024-01-31', status: 'Paid' },
          { description: 'Transport Fee', amount: 300, dueDate: '2024-02-15', status: 'Pending' },
          { description: 'Lab Fees', amount: 150, dueDate: '2024-02-28', status: 'Pending' }
        ]), 500)),
        // Mock messages
        new Promise(resolve => setTimeout(() => resolve([
          { id: 1, subject: 'Mathematics Progress', unread: true },
          { id: 2, subject: 'Science Fair Reminder', unread: false }
        ]), 500))
      ]);

      // Calculate stats based on selected child
      const currentChild = students[selectedChild];
      const childrenCount = students.length;
      const unreadCount = messages.filter(msg => msg.unread).length;
      
      // Calculate average grade
      const gradeValues = grades.map(grade => {
        const letter = grade.letterGrade;
        if (letter.includes('A')) return 4.0;
        if (letter.includes('B')) return 3.0;
        if (letter.includes('C')) return 2.0;
        return 1.0;
      });
      const averageGrade = gradeValues.length > 0 
        ? (gradeValues.reduce((a, b) => a + b, 0) / gradeValues.length).toFixed(1)
        : 'N/A';

      const feeStatus = fees.some(fee => fee.status === 'Pending') ? 'Pending' : 'Paid';

      setStats({
        childrenCount,
        attendanceRate: currentChild?.attendance || '0%',
        averageGrade: averageGrade !== 'N/A' ? `${averageGrade} GPA` : 'N/A',
        feeStatus
      });

      setChildren(students);
      setChildProgress(progress);
      setRecentGrades(grades.slice(0, 4));
      setAttendanceSummary([
        { month: 'January', present: 18, absent: 2, late: 1 },
        { month: 'December', present: 22, absent: 0, late: 0 },
        { month: 'November', present: 20, absent: 1, late: 2 }
      ]);
      setUpcomingEvents(events);
      setFeePayments(fees);
      setUnreadMessages(unreadCount);

    } catch (error) {
      console.error('Failed to load parent data:', error);
    } finally {
      setLoading(false);
    }
  };

  const currentChild = children[selectedChild];

  const getGradeColor = (grade) => {
    if (!grade || grade === 'N/A') return 'bg-gray-100 text-gray-600';
    if (grade.includes('A')) return 'bg-green-100 text-green-600';
    if (grade.includes('B')) return 'bg-blue-100 text-blue-600';
    if (grade.includes('C')) return 'bg-yellow-100 text-yellow-600';
    return 'bg-red-100 text-red-600';
  };

  const getStatusColor = (status) => {
    return status === 'Paid' 
      ? 'bg-green-100 text-green-800'
      : 'bg-yellow-100 text-yellow-800';
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'improving': return <FontAwesomeIcon icon={faArrowUp} className="text-green-500" />;
      case 'declining': return <FontAwesomeIcon icon={faArrowDown} className="text-red-500" />;
      default: return <FontAwesomeIcon icon={faMinus} className="text-gray-500" />;
    }
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'meeting': return 'bg-blue-100 text-blue-800';
      case 'event': return 'bg-purple-100 text-purple-800';
      case 'academic': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleChildChange = (index) => {
    setSelectedChild(index);
    // In real app, we'd reload data for the selected child
    setTimeout(() => loadParentData(), 500);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Parent Dashboard</h1>
        <div className="text-sm text-gray-600">
          Monitoring academic progress and school activities
        </div>
      </div>

      {/* Child Selector */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <label className="block text-sm font-medium text-gray-700">
            Monitoring Child:
          </label>
          {unreadMessages > 0 && (
            <span className="flex items-center text-sm text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
              <FontAwesomeIcon icon={faBell} className="mr-1" />
              {unreadMessages} unread messages
            </span>
          )}
        </div>
        <select
          value={selectedChild}
          onChange={(e) => handleChildChange(parseInt(e.target.value))}
          className="w-full max-w-xs bg-gray-50 border border-gray-300 text-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        >
          {children.map((child, index) => (
            <option key={child.id} value={index}>
              {child.name} - {child.grade} (ID: {child.studentId})
            </option>
          ))}
        </select>
        {currentChild && (
          <div className="mt-4 flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
            <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">{currentChild.avatar}</span>
            </div>
            <div>
              <p className="font-semibold text-gray-900">{currentChild.name}</p>
              <p className="text-sm text-gray-600">{currentChild.grade} • Attendance: {currentChild.attendance}</p>
            </div>
          </div>
        )}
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
              <FontAwesomeIcon icon={faUserGraduate} className="text-purple-600 text-xl" />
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
        {/* Academic Progress */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Academic Progress</h2>
            <button 
              className="text-purple-600 hover:text-purple-700 font-medium"
              onClick={() => setActiveView('progress')}
            >
              View Details
            </button>
          </div>
          
          <div className="space-y-4">
            {childProgress.map((subject, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{subject.subject}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-sm text-gray-600">Current:</span>
                    <span className={`px-2 py-1 rounded text-sm font-medium ${getGradeColor(subject.currentGrade)}`}>
                      {subject.currentGrade}
                    </span>
                    <span className="flex items-center text-sm text-gray-600">
                      {getTrendIcon(subject.trend)}
                      <span className="ml-1 capitalize">{subject.trend}</span>
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                    Details
                  </button>
                </div>
              </div>
            ))}
            {childProgress.length === 0 && (
              <p className="text-gray-500 text-center py-4">No progress data available</p>
            )}
          </div>
        </div>

        {/* Upcoming School Events */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Upcoming School Events</h2>
            <button 
              className="text-purple-600 hover:text-purple-700 font-medium"
              onClick={() => setActiveView('schedule')}
            >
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
                  <span className={`text-xs px-2 py-1 rounded-full ${getEventTypeColor(event.type)}`}>
                    {event.type}
                  </span>
                </div>
              </div>
            ))}
            {upcomingEvents.length === 0 && (
              <p className="text-gray-500 text-center py-4">No upcoming events</p>
            )}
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

        {/* Recent Grades & Attendance */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Performance</h2>
            <div className="flex space-x-2">
              <button 
                className="text-purple-600 hover:text-purple-700 font-medium"
                onClick={() => setActiveView('grades')}
              >
                Grades
              </button>
              <button 
                className="text-purple-600 hover:text-purple-700 font-medium"
                onClick={() => setActiveView('attendance')}
              >
                Attendance
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {/* Recent Grades */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Recent Grades</h4>
              <div className="space-y-3">
                {recentGrades.map((grade, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      {grade.assignmentId === 1 ? 'Algebra Quiz' : 'Physics Lab'}
                    </span>
                    <span className={`px-2 py-1 rounded text-sm font-medium ${getGradeColor(grade.letterGrade)}`}>
                      {grade.letterGrade}
                    </span>
                  </div>
                ))}
                {recentGrades.length === 0 && (
                  <p className="text-gray-500 text-sm">No recent grades</p>
                )}
              </div>
            </div>

            {/* Attendance Summary */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Attendance Summary</h4>
              <div className="space-y-3">
                {attendanceSummary.map((month, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">{month.month}</span>
                    <div className="flex space-x-2 text-xs">
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                        {month.present}P
                      </span>
                      <span className="bg-red-100 text-red-800 px-2 py-1 rounded">
                        {month.absent}A
                      </span>
                      <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                        {month.late}L
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            className="p-4 bg-blue-50 rounded-lg text-center hover:bg-blue-100 transition-colors duration-200"
            onClick={() => setActiveView('messages')}
          >
            <FontAwesomeIcon icon={faComments} className="text-blue-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">Message Teacher</p>
          </button>
          <button 
            className="p-4 bg-green-50 rounded-lg text-center hover:bg-green-100 transition-colors duration-200"
            onClick={() => setActiveView('schedule')}
          >
            <FontAwesomeIcon icon={faCalendarAlt} className="text-green-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">Schedule Meeting</p>
          </button>
          <button 
            className="p-4 bg-purple-50 rounded-lg text-center hover:bg-purple-100 transition-colors duration-200"
            onClick={() => setActiveView('fees')}
          >
            <FontAwesomeIcon icon={faMoneyBill} className="text-purple-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">Pay Fees</p>
          </button>
          <button 
            className="p-4 bg-orange-50 rounded-lg text-center hover:bg-orange-100 transition-colors duration-200"
            onClick={() => setActiveView('progress')}
          >
            <FontAwesomeIcon icon={faChartLine} className="text-orange-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">View Report Card</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboardContent;