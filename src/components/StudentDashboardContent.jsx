// src/components/StudentDashboardContent.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBook, 
  faTasks,
  faChartBar,
  faCalendarAlt,
  faClock,
  faCheckCircle,
  faExclamationTriangle,
  faFileUpload
} from '@fortawesome/free-solid-svg-icons';

const StudentDashboardContent = ({ setActiveView }) => {
  const [stats, setStats] = useState({
    enrolledCourses: 0,
    assignmentsDue: 0,
    averageGrade: 'N/A',
    attendance: '0%'
  });
  const [todaysSchedule, setTodaysSchedule] = useState([]);
  const [upcomingAssignments, setUpcomingAssignments] = useState([]);
  const [recentGrades, setRecentGrades] = useState([]);
  const [currentCourses, setCurrentCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadStudentData();
    }
  }, [user]);

  const loadStudentData = async () => {
    try {
      const [courses, assignments, grades, enrollments] = await Promise.all([
        apiService.getCourses(),
        apiService.getAssignments(),
        apiService.getGrades(user.id),
        // Mock enrollments - in real app, this would be API call
        new Promise(resolve => setTimeout(() => resolve([
          { courseId: 1, currentGrade: 'A-' },
          { courseId: 2, currentGrade: 'B+' }
        ]), 500))
      ]);

      // Calculate student stats
      const enrolledCourses = enrollments.length;
      const assignmentsDue = assignments.filter(assignment => 
        new Date(assignment.dueDate) > new Date()
      ).length;
      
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

      setStats({
        enrolledCourses,
        assignmentsDue,
        averageGrade: averageGrade !== 'N/A' ? `${averageGrade} GPA` : 'N/A',
        attendance: '96%' // Mock data
      });

      // Get current courses with grades
      const studentCourses = courses.filter(course => 
        enrollments.some(enrollment => enrollment.courseId === course.id)
      ).map(course => {
        const enrollment = enrollments.find(e => e.courseId === course.id);
        return {
          ...course,
          currentGrade: enrollment?.currentGrade || 'N/A'
        };
      });

      setCurrentCourses(studentCourses);

      // Mock today's schedule based on courses
      const schedule = studentCourses.map(course => ({
        time: course.schedule,
        subject: course.name,
        teacher: course.teacher,
        room: course.room
      }));

      setTodaysSchedule(schedule);

      // Process assignments with submission status
      const studentAssignments = assignments.map(assignment => {
        const course = studentCourses.find(c => c.id === assignment.courseId);
        const submission = grades.find(g => g.assignmentId === assignment.id);
        
        return {
          ...assignment,
          courseName: course?.name || 'Unknown Course',
          status: submission ? 'submitted' : 'pending',
          submitted: !!submission,
          grade: submission?.letterGrade
        };
      });

      setUpcomingAssignments(studentAssignments.slice(0, 4));
      setRecentGrades(grades.slice(0, 5));

    } catch (error) {
      console.error('Failed to load student data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAssignmentStatus = (assignment) => {
    const dueDate = new Date(assignment.dueDate);
    const today = new Date();
    
    if (assignment.submitted) return 'submitted';
    if (dueDate < today) return 'overdue';
    if ((dueDate - today) / (1000 * 60 * 60 * 24) <= 1) return 'urgent';
    return 'upcoming';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'submitted': return 'bg-green-100 text-green-800 border-green-200';
      case 'overdue': return 'bg-red-100 text-red-800 border-red-200';
      case 'urgent': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'submitted': return faCheckCircle;
      case 'overdue': return faExclamationTriangle;
      case 'urgent': return faClock;
      default: return faTasks;
    }
  };

  const getGradeColor = (grade) => {
    if (!grade || grade === 'N/A') return 'bg-gray-100 text-gray-600';
    if (grade.includes('A')) return 'bg-green-100 text-green-600';
    if (grade.includes('B')) return 'bg-blue-100 text-blue-600';
    if (grade.includes('C')) return 'bg-yellow-100 text-yellow-600';
    return 'bg-red-100 text-red-600';
  };

  const handleSubmitAssignment = (assignmentId) => {
    // In real app, this would open a submission modal
    alert(`Submit assignment ${assignmentId} - This would open a submission form`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
        <div className="text-sm text-gray-600">
          Welcome back, <span className="font-semibold">{user?.name}</span>!
        </div>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faBook} className="text-blue-600 text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Enrolled Courses</p>
              <p className="text-2xl font-bold text-gray-900">{stats.enrolledCourses}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faTasks} className="text-orange-600 text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Assignments Due</p>
              <p className="text-2xl font-bold text-gray-900">{stats.assignmentsDue}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faChartBar} className="text-green-600 text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Average Grade</p>
              <p className="text-2xl font-bold text-gray-900">{stats.averageGrade}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FontAwesomeIcon icon={faCalendarAlt} className="text-purple-600 text-xl" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Attendance</p>
              <p className="text-2xl font-bold text-gray-900">{stats.attendance}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Today's Schedule</h2>
            <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </span>
          </div>
          
          <div className="space-y-4">
            {todaysSchedule.map((session, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-indigo-50 transition-colors duration-200">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{session.subject}</h4>
                  <p className="text-sm text-gray-600">{session.teacher} • {session.room}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{session.time}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    index === 0 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {index === 0 ? 'Next' : 'Upcoming'}
                  </span>
                </div>
              </div>
            ))}
            {todaysSchedule.length === 0 && (
              <p className="text-gray-500 text-center py-4">No classes scheduled for today</p>
            )}
          </div>
        </div>

        {/* Upcoming Assignments */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Upcoming Assignments</h2>
            <button 
              className="text-indigo-600 hover:text-indigo-700 font-medium"
              onClick={() => setActiveView('assignments')}
            >
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {upcomingAssignments.map((assignment) => {
              const status = getAssignmentStatus(assignment);
              return (
                <div key={assignment.id} className={`p-4 border rounded-lg transition-colors duration-200 ${getStatusColor(status)}`}>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-900">{assignment.title}</h4>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs px-2 py-1 bg-white rounded-full border">
                        Due: {assignment.dueDate}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{assignment.courseName}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <FontAwesomeIcon icon={getStatusIcon(status)} className="text-sm" />
                      <span className="text-sm capitalize">{status}</span>
                      {assignment.grade && (
                        <span className={`text-xs px-2 py-1 rounded-full ${getGradeColor(assignment.grade)}`}>
                          Grade: {assignment.grade}
                        </span>
                      )}
                    </div>
                    {status !== 'submitted' && (
                      <button 
                        onClick={() => handleSubmitAssignment(assignment.id)}
                        className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-indigo-700 transition-colors flex items-center"
                      >
                        <FontAwesomeIcon icon={faFileUpload} className="mr-1" />
                        Submit
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
            {upcomingAssignments.length === 0 && (
              <p className="text-gray-500 text-center py-4">No upcoming assignments</p>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Courses */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Current Courses</h2>
          
          <div className="space-y-4">
            {currentCourses.map((course) => (
              <div key={course.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{course.name}</h4>
                  <p className="text-sm text-gray-600">
                    {course.teacher} • {course.schedule} • {course.room}
                  </p>
                </div>
                <div className={`px-3 py-2 rounded-lg font-bold ${getGradeColor(course.currentGrade)}`}>
                  {course.currentGrade}
                </div>
              </div>
            ))}
            {currentCourses.length === 0 && (
              <p className="text-gray-500 text-center py-4">No courses enrolled</p>
            )}
          </div>
          
          <button className="w-full mt-4 text-center text-indigo-600 hover:text-indigo-700 font-medium py-2">
            View All Courses →
          </button>
        </div>

        {/* Recent Grades */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Grades</h2>
            <button 
              className="text-indigo-600 hover:text-indigo-700 font-medium"
              onClick={() => setActiveView('grades')}
            >
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {recentGrades.map((grade, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">
                    {grade.assignmentId === 1 ? 'Algebra Quiz' : 
                     grade.assignmentId === 2 ? 'Physics Lab Report' : 
                     `Assignment ${grade.assignmentId}`}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {grade.courseId === 1 ? 'Mathematics' : 
                     grade.courseId === 2 ? 'Physics' : 'Course'} • 
                    {new Date(grade.gradedAt).toLocaleDateString()}
                  </p>
                </div>
                <div className={`px-3 py-2 rounded-lg font-bold ${getGradeColor(grade.letterGrade)}`}>
                  {grade.letterGrade}
                </div>
              </div>
            ))}
            {recentGrades.length === 0 && (
              <p className="text-gray-500 text-center py-4">No grades available</p>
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
            onClick={() => setActiveView('courses')}
          >
            <FontAwesomeIcon icon={faBook} className="text-blue-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">Course Materials</p>
          </button>
          <button 
            className="p-4 bg-green-50 rounded-lg text-center hover:bg-green-100 transition-colors duration-200"
            onClick={() => setActiveView('assignments')}
          >
            <FontAwesomeIcon icon={faFileUpload} className="text-green-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">Submit Work</p>
          </button>
          <button 
            className="p-4 bg-purple-50 rounded-lg text-center hover:bg-purple-100 transition-colors duration-200"
            onClick={() => setActiveView('grades')}
          >
            <FontAwesomeIcon icon={faChartBar} className="text-purple-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">View Progress</p>
          </button>
          <button 
            className="p-4 bg-orange-50 rounded-lg text-center hover:bg-orange-100 transition-colors duration-200"
            onClick={() => setActiveView('messages')}
          >
            <FontAwesomeIcon icon={faTasks} className="text-orange-600 text-xl mb-2" />
            <p className="font-medium text-gray-900">Ask Question</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboardContent;