import React from 'react';
import { Database, Cpu, Layers, ShieldCheck, Package, RefreshCw, Activity, CheckCircle, XCircle, AlertCircle, Clock } from 'lucide-react';
import { integrationSystems } from '../../utils/mockData';
import '../../styles/Components.css';

const getIcon = (iconName) => {
  switch(iconName) {
    case 'Database': return <Database size={32} />;
    case 'Cpu': return <Cpu size={32} />;
    case 'Layers': return <Layers size={32} />;
    case 'ShieldCheck': return <ShieldCheck size={32} />;
    case 'Package': return <Package size={32} />;
    default: return <Database size={32} />;
  }
};

const getHealthIcon = (health) => {
  switch(health) {
    case 'Healthy': return <CheckCircle size={16} color="var(--success)" />;
    case 'Critical': return <XCircle size={16} color="var(--danger)" />;
    case 'Warning': return <AlertCircle size={16} color="var(--warning)" />;
    default: return <Activity size={16} />;
  }
};

const Integrations = () => {
  return (
    <div className="integrations-grid">
      {integrationSystems.map(system => (
        <div key={system.id} className="integration-card">
          <div className="integration-card-header">
            <div className="integration-icon-container">
              {getIcon(system.icon)}
            </div>
            <div className={`status-pill pill-${system.status.toLowerCase()}`}>
              {system.status === 'Syncing' && <RefreshCw size={12} className="spinning" />}
              {system.status}
            </div>
          </div>
          
          <div className="integration-body">
            <h3>{system.name}</h3>
            <div className="health-status">
              {getHealthIcon(system.health)}
              <span>System Health: {system.health}</span>
            </div>
            <div className="last-sync">
              <Clock size={14} />
              <span>Last Sync: {system.lastSync}</span>
            </div>
          </div>
          
          <div className="integration-footer">
            <button className="refresh-btn">
              <RefreshCw size={18} /> Sync Now
            </button>
            <button className="settings-btn">Configure</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Integrations;
