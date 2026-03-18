import React from 'react';
import { User } from 'lucide-react';
import GlobalSearch from './GlobalSearch';
import NotificationDropdown from './NotificationDropdown';
import { useRole } from '../context/RoleContext';
import '../styles/Components.css';

const Header = ({ title }) => {
  const { role } = useRole();

  return (
    <header className="header">
      <div className="header-left">
        <h1>{title}</h1>
      </div>
      <div className="header-right">
        <GlobalSearch />
        <NotificationDropdown />
        <div className="user-profile">
          <div className="avatar">
            <User size={20} />
          </div>
          <div className="user-info">
            <span className="user-name">Alex Johnson</span>
            <span className="user-role">{role} Member</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
