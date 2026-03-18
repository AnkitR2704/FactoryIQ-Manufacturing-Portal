import React, { useState, useEffect } from 'react';
import { 
  User, Bell, Shield, Globe, Moon, Sun, 
  Database, HardDrive, RefreshCcw, Save, Trash2, Camera
} from 'lucide-react';
import { useRole } from '../context/RoleContext';
import { useTheme } from '../context/ThemeContext';
import '../styles/Components.css';

const SettingsPage = () => {
  const { role } = useRole();
  const { isDarkMode, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  
  // Profile state
  const [profile, setProfile] = useState({
    displayName: 'Admin User',
    email: 'admin@nexgile.com',
    role: role || 'Administrator'
  });

  const [isEditing, setIsEditing] = useState(false);

  // Load saved settings
  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  const handleAction = (action) => {
    alert(`Setting Action: ${action} initiated.`);
  };

  const handleToggleNotifications = () => {
    setNotifications(!notifications);
    alert(`Notifications ${!notifications ? 'Enabled' : 'Disabled'}`);
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const saveSettings = () => {
    localStorage.setItem('userProfile', JSON.stringify(profile));
    setIsEditing(false);
    alert('Settings saved successfully!');
  };

  return (
    <div className="settings-page">
      <div className="section-header">
        <h2>System Settings</h2>
        <button className="primary-btn" onClick={saveSettings}>
          <Save size={18} /> Save Changes
        </button>
      </div>

      <div className="dashboard-grid">
        {/* Profile Settings */}
        <div className="table-card">
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0 }}><User size={20} /> Profile Configuration</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              {isEditing ? (
                <>
                  <button className="primary-btn" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={saveSettings}>
                    Save
                  </button>
                  <button className="text-btn" onClick={() => setIsEditing(false)}>
                    Cancel
                  </button>
                </>
              ) : (
                <button className="text-btn" onClick={() => setIsEditing(true)}>
                  Edit Profile
                </button>
              )}
            </div>
          </div>
          <div className="settings-list">
            <div className="settings-item-form">
              <label>Display Name</label>
              {isEditing ? (
                <input 
                  type="text" 
                  name="displayName"
                  className="modal-input" 
                  value={profile.displayName}
                  onChange={handleProfileChange}
                />
              ) : (
                <div className="read-only-val">{profile.displayName}</div>
              )}
            </div>
            
            <div className="settings-item-form">
              <label>Email Address</label>
              {isEditing ? (
                <input 
                  type="email" 
                  name="email"
                  className="modal-input" 
                  value={profile.email}
                  onChange={handleProfileChange}
                />
              ) : (
                <div className="read-only-val">{profile.email}</div>
              )}
            </div>

            <div className="settings-item-form">
              <label>Access Role</label>
              <div className="read-only-val">
                <span className="user-role" style={{ marginTop: 0 }}>{profile.role}</span>
              </div>
            </div>

            <div className="settings-item" style={{ marginTop: '12px' }}>
              <div>
                <strong>Profile Photo</strong>
                <p>Personalize your workspace account</p>
              </div>
              <button className="icon-btn-text" onClick={() => handleAction('Upload Photo')}>
                <Camera size={18} /> Upload
              </button>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="table-card">
          <div className="card-header">
            <h3><Globe size={20} /> App Preferences</h3>
          </div>
          <div className="settings-list">
            <div className="settings-item">
              <div>
                <strong>Appearance</strong>
                <p>Switch between light and dark themes</p>
              </div>
              <button className="icon-btn-text" onClick={toggleTheme}>
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                {isDarkMode ? 'Light' : 'Dark'} Mode
              </button>
            </div>
            <div className="settings-item">
              <div>
                <strong>System Language</strong>
                <p>Current: English (US)</p>
              </div>
              <button className="text-btn" onClick={() => handleAction('Change Language')}>Change</button>
            </div>
            <div className="settings-item">
              <div>
                <strong>Notifications</strong>
                <p>Configure desktop & email alerts</p>
              </div>
              <button className="icon-btn-text" onClick={handleToggleNotifications}>
                <Bell size={18} /> {notifications ? 'Enabled' : 'Disabled'}
              </button>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="table-card">
          <div className="card-header">
            <h3><Database size={20} /> Data & Security</h3>
          </div>
          <div className="settings-list">
            <div className="settings-item">
              <div>
                <strong>Export All Data</strong>
                <p>Download your system data as CSV</p>
              </div>
              <button className="icon-btn-text" onClick={() => handleAction('Export Data')}>
                <HardDrive size={18} /> Export
              </button>
            </div>
            <div className="settings-item">
              <div>
                <strong>Sync Database</strong>
                <p>Force synchronization with ERP</p>
              </div>
              <button className="icon-btn-text" onClick={() => handleAction('Force Sync')}>
                <RefreshCcw size={18} /> Sync Now
              </button>
            </div>
            <div className="settings-item">
              <div>
                <strong>Two-Factor Auth</strong>
                <p>Additional security layer for your account</p>
              </div>
              <button className="text-btn" onClick={() => handleAction('Setup 2FA')}>Configure</button>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="table-card border-danger">
          <div className="card-header">
            <h3 className="text-danger"><Shield size={20} /> Danger Zone</h3>
          </div>
          <div className="settings-list">
            <div className="settings-item">
              <div>
                <strong>Clear System Cache</strong>
                <p>Resets local storage and session data</p>
              </div>
              <button className="text-btn text-danger" onClick={() => handleAction('Clear Cache')}>Clear</button>
            </div>
            <div className="settings-item">
              <div>
                <strong>Delete Account</strong>
                <p>Permanently remove your access</p>
              </div>
              <button className="download-all-btn bg-danger" onClick={() => handleAction('Delete Account')}>
                <Trash2 size={18} /> Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
