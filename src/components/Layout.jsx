import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import '../styles/App.css';

const Layout = () => {
  const location = useLocation();
  
  // Map path to title
  const getTitle = (path) => {
    if (path.startsWith('/data/')) {
      const sub = path.split('/')[2];
      return sub.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
    }
    switch(path) {
      case '/dashboard': return 'Executive Dashboard';
      case '/analytics/executive': return 'Executive Analytics';
      case '/analytics/reports': return 'Report Builder';
      case '/analytics/customer': return 'Customer Portal';
      case '/integrations': return 'System Integrations';
      case '/production': return 'Production Operations';
      case '/quality': return 'Quality Control';
      case '/supply-chain': return 'Supply Chain Management';
      default: return 'Manufacturing Portal';
    }
  };

  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        <Header title={getTitle(location.pathname)} />
        <div className="content-body">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
