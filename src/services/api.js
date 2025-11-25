// src/services/api.js
const API_BASE_URL = 'http://localhost:3001';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Auth endpoints
  async login(email, password) {
    const users = await this.request('/users');
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      throw new Error('Invalid credentials');
    }
    // Remove password from returned user object
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  // Admissions endpoints
  async submitAdmission(formData) {
    const admission = {
      ...formData,
      status: 'pending',
      submittedAt: new Date().toISOString(),
    };
    return await this.request('/admissions', {
      method: 'POST',
      body: JSON.stringify(admission),
    });
  }

  async getAdmissions() {
    return await this.request('/admissions');
  }

  async updateAdmissionStatus(id, status) {
    return await this.request(`/admissions/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  // Contact endpoints
  async submitContact(formData) {
    const contact = {
      ...formData,
      status: 'new',
      submittedAt: new Date().toISOString(),
    };
    return await this.request('/contacts', {
      method: 'POST',
      body: JSON.stringify(contact),
    });
  }

  async getContacts() {
    return await this.request('/contacts');
  }

  // Student endpoints
  async getStudents() {
    return await this.request('/students');
  }

  async getStudent(id) {
    return await this.request(`/students/${id}`);
  }

  // Course endpoints
  async getCourses() {
    return await this.request('/courses');
  }

  async getCourse(id) {
    return await this.request(`/courses/${id}`);
  }

// Add to src/services/api.js
// Student methods
async getStudentEnrollments(studentId) {
  return await this.request(`/studentEnrollments?studentId=${studentId}`);
}

async getStudentAttendance(studentId) {
  return await this.request(`/attendance?studentId=${studentId}`);
}

async getStudentSubmissions(studentId) {
  return await this.request(`/submissions?studentId=${studentId}`);
}

async submitAssignment(submissionData) {
  return await this.request('/submissions', {
    method: 'POST',
    body: JSON.stringify(submissionData),
  });
}




  // Assignment endpoints
  async getAssignments() {
    return await this.request('/assignments');
  }

  async createAssignment(assignmentData) {
    return await this.request('/assignments', {
      method: 'POST',
      body: JSON.stringify(assignmentData),
    });
  }

  // Grade endpoints
  async getGrades(studentId) {
    const grades = await this.request('/grades');
    return grades.filter(grade => grade.studentId === studentId);
  }

  async submitGrade(gradeData) {
    return await this.request('/grades', {
      method: 'POST',
      body: JSON.stringify(gradeData),
    });
  }

// In api.js

// Staff methods
async getCoursesByTeacher(teacherId) {
  // We assume courses have a teacherId field
  return await this.request(`/courses?teacherId=${teacherId}`);
}

async getAssignmentsByCourse(courseId) {
  return await this.request(`/assignments?courseId=${courseId}`);
}

async getSubmissionsByAssignment(assignmentId) {
  return await this.request(`/submissions?assignmentId=${assignmentId}`);
}

async getAttendanceByCourse(courseId) {
  return await this.request(`/attendance?courseId=${courseId}`);
}


// Add to src/services/api.js
// Staff methods
async getStaffProfile(staffId) {
  const staff = await this.request(`/staff?userId=${staffId}`);
  return staff[0] || null;
}

async getTeacherClasses(teacherId) {
  return await this.request(`/classes?teacherId=${teacherId}`);
}

async getAssignmentSubmissions(assignmentId) {
  return await this.request(`/studentAssignments?assignmentId=${assignmentId}`);
}

async submitGrade(submissionId, gradeData) {
  return await this.request(`/studentAssignments/${submissionId}`, {
    method: 'PATCH',
    body: JSON.stringify(gradeData),
  });
}


// Add to src/services/api.js
// Parent methods
async getParentChildren(parentId) {
  return await this.request(`/parentChildren?parentId=${parentId}`);
}

async getChildProgress(studentId) {
  return await this.request(`/childProgress?studentId=${studentId}`);
}

async getParentMessages(parentId) {
  return await this.request(`/parentMessages?parentId=${parentId}`);
}

async sendMessageToTeacher(messageData) {
  return await this.request('/parentMessages', {
    method: 'POST',
    body: JSON.stringify(messageData),
  });
}

// Add to src/services/api.js
// Notification methods
async getNotifications() {
  return await this.request('/notifications');
}

async getNotificationSettings() {
  return await this.request('/notificationSettings');
}

async updateNotification(id, data) {
  return await this.request(`/notifications/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

async deleteNotification(id) {
  return await this.request(`/notifications/${id}`, {
    method: 'DELETE',
  });
}

async updateNotificationSettings(id, data) {
  return await this.request(`/notificationSettings/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

async createNotificationSettings(data) {
  return await this.request('/notificationSettings', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// Method to create new notifications (for other components to use)
async createNotification(notificationData) {
  return await this.request('/notifications', {
    method: 'POST',
    body: JSON.stringify(notificationData),
  });
}

}



export const apiService = new ApiService();