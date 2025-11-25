// src/utils/notifications.js
import { apiService } from '../services/api';

export const NotificationService = {
  async createGradeNotification(studentId, assignmentName, grade) {
    return await NotificationService.createGradeNotification({
      userId: studentId,
      type: 'grade',
      title: 'New Grade Posted',
      message: `Your ${assignmentName} has been graded: ${grade}`,
      relatedId: null,
      read: false,
      createdAt: new Date().toISOString()
    });
  },

  async createAssignmentNotification(studentId, assignmentName, daysUntilDue) {
    return await apiService.createNotification({
      userId: studentId,
      type: 'assignment',
      title: 'Assignment Due Soon',
      message: `${assignmentName} due in ${daysUntilDue} day${daysUntilDue !== 1 ? 's' : ''}`,
      relatedId: null,
      read: false,
      createdAt: new Date().toISOString()
    });
  },

  async createAttendanceNotification(parentId, studentName, date) {
    return await apiService.createNotification({
      userId: parentId,
      type: 'attendance',
      title: 'Attendance Alert',
      message: `Your child ${studentName} was marked absent on ${date}`,
      relatedId: null,
      read: false,
      createdAt: new Date().toISOString()
    });
  },

  async createApplicationNotification(adminId, applicantName) {
    return await apiService.createNotification({
      userId: adminId,
      type: 'application',
      title: 'New Application',
      message: `${applicantName} submitted an application`,
      relatedId: null,
      read: false,
      createdAt: new Date().toISOString()
    });
  }
};