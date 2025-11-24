// src/components/Login.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUserShield, 
  faChalkboardTeacher, 
  faUserGraduate,
  faUsers,
  faEye,
  faEyeSlash,
  faArrowLeft
} from '@fortawesome/free-solid-svg-icons';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('admin');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      const from = location.state?.from || `/${user.role}`;
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, user, navigate, location]);

  const userTypes = [
    {
      id: 'admin',
      title: 'Administrator',
      description: 'System administration and management',
      icon: faUserShield,
      color: 'bg-red-500',
      placeholder: 'admin@edumanage.edu'
    },
    {
      id: 'staff',
      title: 'Staff/Teacher',
      description: 'Class management and teaching',
      icon: faChalkboardTeacher,
      color: 'bg-green-500',
      placeholder: 'staff@edumanage.edu'
    },
    {
      id: 'student',
      title: 'Student',
      description: 'Course access and learning',
      icon: faUserGraduate,
      color: 'bg-indigo-500',
      placeholder: 'student@edumanage.edu'
    },
    {
      id: 'parent',
      title: 'Parent',
      description: 'Child progress monitoring',
      icon: faUsers,
      color: 'bg-purple-500',
      placeholder: 'parent@edumanage.edu'
    }
  ];

  const currentUserType = userTypes.find(type => type.id === userType);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!email || !password) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    const result = await login(email, password, userType);
    
    if (result.success) {
      navigate(`/${userType}`, { replace: true });
    } else {
      setError(result.error);
    }
    
    setIsLoading(false);
  };

  const handleDemoLogin = (type) => {
    const demoCredentials = {
      admin: { email: 'admin@edumanage.edu', password: 'password123' },
      staff: { email: 'john.doe@edumanage.edu', password: 'password123' },
      student: { email: 'emma.smith@edumanage.edu', password: 'password123' },
      parent: { email: 'parent.smith@edumanage.edu', password: 'password123' }
    };

    const creds = demoCredentials[type];
    setUserType(type);
    setEmail(creds.email);
    setPassword(creds.password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <a 
            href="/portal"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="mr-2" />
            Back to Portal Selection
          </a>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h1>
          <p className="text-lg text-gray-600">
            Sign in to access your school portal
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Side - User Type Selection */}
            <div className="bg-gray-50 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Your Role</h2>
              
              <div className="space-y-4">
                {userTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setUserType(type.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                      userType === type.id
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-12 h-12 ${type.color} rounded-lg flex items-center justify-center text-white mr-4`}>
                        <FontAwesomeIcon icon={type.icon} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{type.title}</h3>
                        <p className="text-sm text-gray-600">{type.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Demo Login Buttons */}
              <div className="mt-8">
                <h3 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">
                  Quick Demo Access
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {userTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => handleDemoLogin(type.id)}
                      className="text-xs bg-gray-200 hover:bg-gray-300 text-gray-700 py-2 px-3 rounded-lg transition-colors duration-200"
                    >
                      {type.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="p-8">
              <div className="flex items-center mb-6">
                <div className={`w-10 h-10 ${currentUserType.color} rounded-lg flex items-center justify-center text-white mr-3`}>
                  <FontAwesomeIcon icon={currentUserType.icon} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{currentUserType.title} Login</h2>
                  <p className="text-sm text-gray-600">Access your {currentUserType.title.toLowerCase()} account</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                    {error}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={currentUserType.placeholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 pr-12"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="remember"
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="remember" className="ml-2 text-sm text-gray-600">
                      Remember me
                    </label>
                  </div>
                  <a href="#" className="text-sm text-blue-600 hover:text-blue-700">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Signing in...
                    </>
                  ) : (
                    `Sign in as ${currentUserType.title}`
                  )}
                </button>
              </form>

              {/* Demo Credentials Info */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="text-sm font-semibold text-blue-900 mb-2">Demo Credentials</h4>
                <p className="text-xs text-blue-700">
                  Email: {currentUserType.placeholder}<br />
                  Password: password123
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Secure access to EduManage School System. Unauthorized access prohibited.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;