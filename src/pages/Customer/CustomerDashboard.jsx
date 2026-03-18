import React, { useState } from 'react';
import { Package, Truck, FileText, Download, Layout, Plus, CheckCircle, Clock, X } from 'lucide-react';
import { recentOrders, shipmentsData } from '../../utils/mockData';
import '../../styles/Components.css';

const AddWidgetModal = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({ program: '', completion: 0, priority: 'Medium' });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: `ORD-${Math.floor(100 + Math.random() * 900)}`,
      status: formData.completion >= 100 ? 'Completed' : 'In Progress'
    });
    setFormData({ program: '', completion: 0, priority: 'Medium' });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Add New Program Widget</h3>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group-vertical">
              <label>Program Name</label>
              <input 
                className="modal-input" 
                required 
                placeholder="e.g. Project Skyline"
                value={formData.program}
                onChange={e => setFormData({...formData, program: e.target.value})}
              />
            </div>
            <div className="form-group-vertical">
              <label>Completion (%)</label>
              <input 
                type="number" 
                className="modal-input" 
                min="0" max="100" 
                required
                value={formData.completion}
                onChange={e => setFormData({...formData, completion: parseInt(e.target.value)})}
              />
            </div>
            <div className="form-group-vertical">
              <label>Priority</label>
              <select 
                className="modal-input"
                value={formData.priority}
                onChange={e => setFormData({...formData, priority: e.target.value})}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="primary-btn">Add Widget</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ManageDashboardModal = ({ isOpen, onClose, programs, onRemove }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Manage Program Widgets</h3>
          <button className="close-btn" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="modal-body">
          <p style={{ marginBottom: '16px', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            Remove programs from your active dashboard view.
          </p>
          <div className="settings-list">
            {programs.map(program => (
              <div key={program.id} className="settings-item" style={{ padding: '12px' }}>
                <div>
                  <strong>{program.program}</strong>
                  <p style={{ margin: 0 }}>{program.id} • {program.completion}% Complete</p>
                </div>
                <button 
                  className="text-btn text-danger" 
                  onClick={() => onRemove(program.id)}
                  title="Remove from dashboard"
                >
                  Remove
                </button>
              </div>
            ))}
            {programs.length === 0 && (
              <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)' }}>
                No active programs on dashboard.
              </div>
            )}
          </div>
        </div>
        <div className="modal-footer">
          <button className="primary-btn" onClick={onClose}>Done</button>
        </div>
      </div>
    </div>
  );
};

const CustomerDashboard = () => {
  const [programs, setPrograms] = useState(recentOrders.slice(0, 3));
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);

  const handleManageDashboard = () => setIsManageModalOpen(true);
  
  const handleAddWidget = (newProgram) => {
    setPrograms([...programs, newProgram]);
  };

  const handleRemoveProgram = (id) => {
    setPrograms(programs.filter(p => p.id !== id));
  };

  const handleViewAllShipments = () => alert('Navigating to full Shipments list...');
  const handleDownload = (doc) => alert(`Downloading ${doc}...`);
  const handleDownloadPackage = () => alert('Generating Compliance Package (PDF)...');

  return (
    <div className="customer-dashboard">
      <div className="section-header">
        <h2>Active Programs</h2>
        <button className="icon-btn-text" onClick={handleManageDashboard}>
          <Layout size={18} /> Manage Dashboard
        </button>
      </div>
      
      <div className="program-status-grid">
        {programs.map(order => (
          <div key={order.id} className="program-card">
            <div className="program-card-header">
              <span className="program-id">{order.id}</span>
              <span className={`badge badge-${order.status === 'Completed' ? 'success' : order.status === 'Delayed' ? 'danger' : 'info'}`}>
                {order.status}
              </span>
            </div>
            <h3>{order.program}</h3>
            <div className="program-card-body">
              <div className="status-item">
                <CheckCircle size={16} /> Quality Certs: Valid
              </div>
              <div className="status-item">
                <Clock size={16} /> Next Milestone: 2 days
              </div>
            </div>
            <div className="program-card-footer">
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${order.completion}%` }}></div>
              </div>
              <span>{order.completion}% Complete</span>
            </div>
          </div>
        ))}
        <div className="add-widget">
          <button onClick={() => setIsAddModalOpen(true)}><Plus size={24} /> <span>Add Widget</span></button>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="table-card">
          <div className="card-header">
            <h3><Truck size={20} /> Shipment Tracking</h3>
            <button className="text-btn" onClick={handleViewAllShipments}>View All</button>
          </div>
          <table>
            <thead>
              <tr>
                <th>Shipment ID</th>
                <th>Destination</th>
                <th>Method</th>
                <th>Status</th>
                <th>ETA</th>
              </tr>
            </thead>
            <tbody>
              {shipmentsData.map(ship => (
                <tr key={ship.id}>
                  <td>{ship.id}</td>
                  <td>{ship.destination}</td>
                  <td>{ship.method}</td>
                  <td><span className="badge badge-info">{ship.status}</span></td>
                  <td>{ship.eta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-card">
          <div className="card-header">
            <h3><FileText size={20} /> Document Access</h3>
          </div>
          <div className="doc-list">
            {['Invoices', 'Quality Reports', 'Certificates', 'Manuals'].map(doc => (
              <div key={doc} className="doc-item">
                <div className="doc-info">
                  <FileText size={18} /> <span>{doc}</span>
                </div>
                <button className="icon-btn" onClick={() => handleDownload(doc)}>
                  <Download size={18} />
                </button>
              </div>
            ))}
          </div>
          <button className="download-all-btn" onClick={handleDownloadPackage}>
            <Download size={20} /> Download Compliance Package
          </button>
        </div>
      </div>
      <AddWidgetModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onSave={handleAddWidget} 
      />
      <ManageDashboardModal
        isOpen={isManageModalOpen}
        onClose={() => setIsManageModalOpen(false)}
        programs={programs}
        onRemove={handleRemoveProgram}
      />
    </div>
  );
};

export default CustomerDashboard;
