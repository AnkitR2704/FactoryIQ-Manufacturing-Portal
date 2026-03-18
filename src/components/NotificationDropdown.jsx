import React, { useState } from 'react';
import { Bell, Circle } from 'lucide-react';
import '../styles/Components.css';

const notifications = [
  { id: 1, title: 'Quality Alert', message: 'Critical defect found in Line A', time: '5m ago', type: 'critical' },
  { id: 2, title: 'Sync Complete', message: 'ERP data synchronized successfully', time: '12m ago', type: 'success' },
  { id: 3, title: 'New Report', message: 'Monthly efficiency report is ready', time: '1h ago', type: 'info' },
];

const NotificationDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="notification-container">
      <button className="icon-btn" onClick={() => setIsOpen(!isOpen)}>
        <Bell size={20} />
        <span className="badge">3</span>
      </button>
      
      {isOpen && (
        <div className="notif-dropdown">
          <div className="notif-header">
            <h3>Notifications</h3>
            <button className="text-btn">Mark all read</button>
          </div>
          <div className="notif-list">
            {notifications.map(notif => (
              <div key={notif.id} className={`notif-item ${notif.type}`}>
                <div className="notif-content">
                  <div className="notif-title">
                    <Circle size={8} fill="currentColor" className="dot" />
                    <span>{notif.title}</span>
                  </div>
                  <p>{notif.message}</p>
                  <span className="notif-time">{notif.time}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="notif-footer">
            <button className="view-all">View all notifications</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationDropdown;
