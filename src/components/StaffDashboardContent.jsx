// src/components/StaffDashboardContent.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUsers, 
  faBook, 
  faChartLine,
  faCalendarAlt,
  faCheckCircle,
  faClock,
  faExclamationCircle
} from '@fortawesome/free-solid-svg-icons';

const StaffDashboardContent = ({ setActiveView }) => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    classesTeaching: 0,
    assignmentsPending: 0,
    attendanceRate: '0%'
  });
  const [todaysClasses, setTodaysClasses] = useState([]);
  const [recentAssignments, setRecentAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadStaffData();
    }
  }, [user]);

  const loadStaffData = async () => {
    try {
      // In a real app, we'd have specific endpoints for staff data
      const [classes, assignments, students, submissions] = await Promise.all([
        apiService.getCourses(),
        apiService.getAssignments(),
        apiService.getStudents(),
        // Mock API call for submissions - in real app, this would be actual endpoint
        new Promise(resolve => setTimeout(() => resolve([
          { assignmentId: 1, submitted: 24, total: 28 },
          { assignmentId: 2, submitted: 18, total: 22 },
          { assignmentId: 3, submitted: 5, total: 30 }
        ]), 500))
      ]);

      // Filter classes for current teacher (in real app, this would be done by API)
      const teacherClasses = classes.filter(course => 
        course.teacher === user.name || course.teacherId === user.id
      );

      // Calculate stats
      const totalStudents = students.length; // In real app, count students in teacher's classes
      const pendingGrading = submissions.filter(sub => 
        (sub.submitted / sub.total) < 1
      ).length;

      setStats({
        totalStudents,
        classesTeaching: teacherClasses.length,
        assignmentsPending: pendingGrading,
        attendanceRate: '94%' // Mock data
      });

      // Mock today's schedule based on teacher's classes
      const todaySchedule = teacherClasses.map(cls => ({
        time: cls.schedule,
        subject: cls.name,
        class: cls.gradeLevel,
        room: cls.room,
        status: 'Upcoming'
      }));

      setTodaysClasses(todaySchedule);

      // Mock assignments data
      const teacherAssignments = assignments.map(assignment => {
        const submission = submissions.find(sub => sub.assignmentId === assignment.id);
        return {
          ...assignment,
          submissions: submission?.submitted || 0,
          total: submission?.total || 0,
          progress: submission ? (submission.submitted / submission.total) * 100 : 0
        };
      });

      setRecentAssignments(teacherAssignments.slice(0, 3));

    } catch (error) {
      console.error('Failed to load staff data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAssignmentStatus = (assignment) => {
    const dueDate = new Date(assignment.dueDate);
    const today = new Date();
    
    if (dueDate < today) return 'overdue';
    if (assignment.progress === 100) return 'completed';
    return 'active';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return faCheckCircle;
      case 'overdue': return faExclamationCircle;
      default: return faClock;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Teacher Dashboard</h1>
        <div className="text-sm text-gray-600">
          Welcome back, <span className="font-semibold">{user?.name}</span>
        </div>
      </div>
      
      {/* Stats Grid */}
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
              <FontAwesomeIcon icon={faBook} className="text-green-600 text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Classes Teaching</p>
              <p className="text-2xl font-bold text-gray-900">{stats.classesTeaching}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faChartLine} className="text-yellow-600 text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Grading</p>
              <p className="text-2xl font-bold text-gray-900">{stats.assignmentsPending}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faCalendarAlt} className="text-purple-600 text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Attendance Rate</p>
              <p className="text-2xl font-bold text-gray-900">{stats.attendanceRate}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Classes */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Today's Schedule</h2>
            <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </span>
          </div>
          
          <div className="space-y-4">
            {todaysClasses.map((session, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-green-50 transition-colors duration-200">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{session.subject}</h4>
                  <p className="text-sm text-gray-600">{session.class} • {session.room}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{session.time}</p>
                  <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                    {session.status}
                  </span>
                </div>
              </div>
            ))}
            {todaysClasses.length === 0 && (
              <p className="text-gray-500 text-center py-4">No classes scheduled for today</p>
            )}
          </div>
        </div>

        {/* Recent Assignments */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Assignments</h2>
            <button 
              className="text-green-600 hover:text-green-700 font-medium"
              onClick={() => setActiveView('assignments')}
            >
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {recentAssignments.map((assignment) => {
              const status = getAssignmentStatus(assignment);
              return (
                <div key={assignment.id} className="p-4 border border-gray-200 rounded-lg hover:border-green-300 transition-colors duration-200">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-900">{assignment.title}</h4>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(status)}`}>
                        <FontAwesomeIcon icon={getStatusIcon(status)} className="mr-1" />
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        new Date(assignment.dueDate) < new Date() 
                          ? 'bg-red-100 text-red-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        Due: {assignment.dueDate}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{assignment.description}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ width: `${assignment.progress}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        {assignment.submissions} of {assignment.total} submitted
                      </p>
                    </div>
                    <button className="ml-4 bg-green-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-700 transition-colors">
                      Grade
                    </button>
                  </div>
                </div>
              );
            })}
            {recentAssignments.length === 0 && (
              <p className="text-gray-500 text-center py-4">No assignments found</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            className="p-4 bg-blue-50 rounded-lg text-center hover:bg-blue-100 transition-colors duration-200"
            onClick={() => setActiveView('assignments')}
          >
            <FontAwesomeIcon icon={faBook} className="text-blue-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">Create Assignment</p>
          </button>
          <button 
            className="p-4 bg-green-50 rounded-lg text-center hover:bg-green-100 transition-colors duration-200"
            onClick={() => setActiveView('attendance')}
          >
            <FontAwesomeIcon icon={faChartLine} className="text-green-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">Take Attendance</p>
          </button>
          <button 
            className="p-4 bg-yellow-50 rounded-lg text-center hover:bg-yellow-100 transition-colors duration-200"
            onClick={() => setActiveView('messages')}
          >
            <FontAwesomeIcon icon={faUsers} className="text-yellow-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">Message Students</p>
          </button>
          <button 
            className="p-4 bg-purple-50 rounded-lg text-center hover:bg-purple-100 transition-colors duration-200"
            onClick={() => setActiveView('schedule')}
          >
            <FontAwesomeIcon icon={faCalendarAlt} className="text-purple-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">View Calendar</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboardContent;