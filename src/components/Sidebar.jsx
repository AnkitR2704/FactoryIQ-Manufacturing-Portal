import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Target, Factory, CheckCircle, Truck, Wrench, MessageSquare, 
  Settings, HelpCircle, LogOut, BarChart3, Database, Users, Package, ShoppingCart, 
  AlertCircle, FileText, Activity, ChevronDown, User
} from 'lucide-react';
import { useRole } from '../context/RoleContext';
import '../styles/Components.css';

const allNavItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['Admin', 'Executive', 'Quality'] },
  { path: '/analytics/executive', icon: BarChart3, label: 'Analytics', roles: ['Admin', 'Executive'] },
  { path: '/analytics/customer', icon: Users, label: 'Customer Portal', roles: ['Admin', 'Customer'] },
  { path: '/production', icon: Factory, label: 'Production', roles: ['Admin', 'Executive', 'Quality'] },
  { path: '/quality', icon: CheckCircle, label: 'Quality Control', roles: ['Admin', 'Quality'] },
  { path: '/supply-chain', icon: Truck, label: 'Supply Chain', roles: ['Admin', 'Executive'] },
  { path: '/integrations', icon: Database, label: 'Integrations', roles: ['Admin'] },
];

const dataModules = [
  { path: '/data/programs', icon: Activity, label: 'Programs' },
  { path: '/data/work-orders', icon: FileText, label: 'Work Orders' },
  { path: '/data/ncr-capa', icon: AlertCircle, label: 'NCR / CAPA' },
  { path: '/data/suppliers', icon: Users, label: 'Suppliers' },
  { path: '/data/shipments', icon: Truck, label: 'Shipments' },
  { path: '/data/inventory', icon: Package, label: 'Inventory' },
  { path: '/data/rma', icon: ShoppingCart, label: 'RMA' },
];

const Sidebar = () => {
  const { role, logout } = useRole();
  const [showData, setShowData] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const filteredNav = allNavItems.filter(item => item.roles.includes(role));

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Factory size={32} color="var(--primary)" />
        <span>NEXGILE</span>
      </div>
      
      <div className="sidebar-role-badge">
        <User size={14} /> <span>{role} View</span>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {filteredNav.map((item) => (
            <li key={item.path}>
              <NavLink to={item.path} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                <item.icon size={20} />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
          
          <li className="nav-group-label" onClick={() => setShowData(!showData)}>
            <span>Core Data</span>
            <ChevronDown size={14} className={showData ? 'rotate-180' : ''} />
          </li>
          
          {showData && dataModules.map((item) => (
            <li key={item.path}>
              <NavLink to={item.path} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                <item.icon size={18} />
                <span className="small-text">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <ul>
          <li><NavLink to="/settings" className="nav-link"><Settings size={20} /><span>Settings</span></NavLink></li>
          <li className="logout">
            <button className="nav-link logout-btn" onClick={handleLogout}>
              <LogOut size={20} />
              <span>Log out</span>
            </button>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
