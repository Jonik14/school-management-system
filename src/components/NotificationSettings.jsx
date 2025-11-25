// src/components/NotificationSettings.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSave,
  faBell,
  faEnvelope,
  faGraduationCap,
  faBook,
  faUser,
  faCalendar
} from '@fortawesome/free-solid-svg-icons';

const NotificationSettings = () => {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    gradeUpdates: true,
    assignmentAlerts: true,
    attendanceAlerts: true,
    messageAlerts: true,
    eventReminders: true
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    loadSettings();
  }, [user]);

  const loadSettings = async () => {
    try {
      const allSettings = await apiService.getNotificationSettings();
      const userSettings = allSettings.find(s => s.userId === user.id);
      if (userSettings) {
        setSettings(userSettings);
      }
    } catch (error) {
      console.error('Failed to load notification settings:', error);
    }
  };

  const handleSettingChange = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const saveSettings = async () => {
    setSaving(true);
    try {
      const allSettings = await apiService.getNotificationSettings();
      const userSettings = allSettings.find(s => s.userId === user.id);
      
      if (userSettings) {
        await apiService.updateNotificationSettings(userSettings.id, settings);
      } else {
        await apiService.createNotificationSettings({
          userId: user.id,
          ...settings
        });
      }
      
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error('Failed to save settings:', error);
    } finally {
      setSaving(false);
    }
  };

  const notificationGroups = [
    {
      title: "General Notifications",
      icon: faBell,
      settings: [
        { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive notifications via email' },
        { key: 'pushNotifications', label: 'Push Notifications', description: 'Receive browser push notifications' }
      ]
    },
    {
      title: "Academic Updates",
      icon: faGraduationCap,
      settings: [
        { key: 'gradeUpdates', label: 'Grade Updates', description: 'Notify when new grades are posted' },
        { key: 'assignmentAlerts', label: 'Assignment Alerts', description: 'Alert for upcoming assignment deadlines' }
      ]
    },
    {
      title: "School Activities",
      icon: faCalendar,
      settings: [
        { key: 'attendanceAlerts', label: 'Attendance Alerts', description: 'Notify about attendance changes' },
        { key: 'eventReminders', label: 'Event Reminders', description: 'Remind about school events and meetings' },
        { key: 'messageAlerts', label: 'Message Alerts', description: 'Notify about new messages from teachers' }
      ]
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Notification Settings</h2>
          <p className="text-gray-600 mt-1">Manage how you receive notifications and alerts</p>
        </div>
        <button
          onClick={saveSettings}
          disabled={saving}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 flex items-center"
        >
          {saving ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Saving...
            </>
          ) : (
            <>
              <FontAwesomeIcon icon={faSave} className="mr-2" />
              Save Changes
            </>
          )}
        </button>
      </div>

      {saved && (
        <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
          Settings saved successfully!
        </div>
      )}

      <div className="space-y-6">
        {notificationGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="border border-gray-200 rounded-lg">
            {/* Group Header */}
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <div className="flex items-center">
                <FontAwesomeIcon icon={group.icon} className="text-gray-600 mr-3" />
                <h3 className="text-lg font-semibold text-gray-900">{group.title}</h3>
              </div>
            </div>

            {/* Settings */}
            <div className="p-4">
              <div className="space-y-4">
                {group.settings.map((setting, settingIndex) => (
                  <div key={setting.key} className="flex items-center justify-between">
                    <div className="flex-1">
                      <label htmlFor={setting.key} className="font-medium text-gray-900 cursor-pointer">
                        {setting.label}
                      </label>
                      <p className="text-sm text-gray-600 mt-1">{setting.description}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={settings[setting.key]}
                      onClick={() => handleSettingChange(setting.key)}
                      className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        settings[setting.key] ? 'bg-blue-600' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          settings[setting.key] ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h4 className="font-semibold text-blue-900 mb-2">Quick Actions</h4>
        <div className="flex space-x-4">
          <button
            onClick={() => setSettings({
              emailNotifications: true,
              pushNotifications: true,
              gradeUpdates: true,
              assignmentAlerts: true,
              attendanceAlerts: true,
              messageAlerts: true,
              eventReminders: true
            })}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            Enable All
          </button>
          <button
            onClick={() => setSettings({
              emailNotifications: false,
              pushNotifications: false,
              gradeUpdates: false,
              assignmentAlerts: false,
              attendanceAlerts: false,
              messageAlerts: false,
              eventReminders: false
            })}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            Disable All
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;