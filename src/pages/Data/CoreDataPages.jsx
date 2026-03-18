import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Plus, ChevronRight, Activity, Package, Truck, Settings, FileText, ShoppingCart, UserCheck, AlertCircle } from 'lucide-react';
import { programsData, workOrders, qualityLogs, suppliersData, shipmentsData, inventoryData, rmaData } from '../../utils/mockData';
import '../../styles/Components.css';

const PageHeader = ({ title, icon: Icon, count, onAdd }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  return (
    <div className="data-page-header">
      <div className="header-left">
        <div className="icon-badge">
          <Icon size={24} />
        </div>
        <div>
          <h2>{title}</h2>
          <span className="total-count">{count} Total Records</span>
        </div>
      </div>
      <div className="header-right">
        <div className="search-bar">
          <Search size={18} />
          <input 
            type="text" 
            placeholder={`Search ${title.toLowerCase()}...`} 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="primary-btn" onClick={onAdd}><Plus size={20} /> New Record</button>
      </div>
    </div>
  );
};

const AddRecordModal = ({ isOpen, onClose, onSave, title, fields }) => {
  const [formData, setFormData] = useState({});

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setFormData({});
    onClose();
  };

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Add New {title}</h3>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {fields.map(field => (
              <div className="form-group-vertical" key={field.name}>
                <label>{field.label}</label>
                {field.type === 'select' ? (
                  <select 
                    className="modal-input" 
                    required 
                    onChange={e => handleChange(field.name, e.target.value)}
                  >
                    <option value="">Select {field.label}</option>
                    {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                ) : (
                  <input 
                    type={field.type || 'text'}
                    className="modal-input"
                    placeholder={field.placeholder}
                    required
                    onChange={e => handleChange(field.name, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="primary-btn">Save Record</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const ProgramsPage = () => {
  const [data, setData] = useState(programsData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const fields = [
    { name: 'name', label: 'Program Name', placeholder: 'e.g. Project Apollo' },
    { name: 'manager', label: 'Manager', placeholder: 'Name' },
    { name: 'budget', label: 'Budget', placeholder: '$0.0M' },
    { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Planning', 'On Hold'] },
    { name: 'progress', label: 'Initial Progress (%)', type: 'number', placeholder: '0' }
  ];

  const handleSave = (newData) => {
    const entry = { ...newData, id: `PRG-${Math.floor(200 + Math.random() * 800)}` };
    setData([entry, ...data]);
  };

  return (
    <div className="data-page">
      <PageHeader title="Programs" icon={Activity} count={data.length} onAdd={() => setIsModalOpen(true)} />
      <div className="table-card mt-24">
        <table>
          <thead>
            <tr><th>ID</th><th>Program Name</th><th>Manager</th><th>Budget</th><th>Status</th><th>Progress</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {data.map(p => (
              <tr key={p.id}>
                <td className="bold">{p.id}</td><td>{p.name}</td><td>{p.manager}</td><td>{p.budget}</td>
                <td><span className={`badge badge-${p.status === 'Active' ? 'success' : 'warning'}`}>{p.status}</span></td>
                <td style={{ width: 180 }}>
                  <div className="progress-container"><div className="progress-bar"><div className="progress-fill" style={{ width: `${p.progress}%` }}></div></div><span>{p.progress}%</span></div>
                </td>
                <td><button className="icon-btn"><MoreVertical size={18} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddRecordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} title="Program" fields={fields} />
    </div>
  );
};

export const WorkOrdersPage = () => {
  const [data, setData] = useState(workOrders);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fields = [
    { name: 'part', label: 'Part Name', placeholder: 'Component X' },
    { name: 'qty', label: 'Quantity', type: 'number', placeholder: '0' },
    { name: 'dueDate', label: 'Due Date', type: 'date' },
    { name: 'status', label: 'Status', type: 'select', options: ['Scheduled', 'In Production', 'Completed'] },
    { name: 'priority', label: 'Priority', type: 'select', options: ['Low', 'Medium', 'High', 'Critical'] }
  ];

  const handleSave = (newData) => {
    const entry = { ...newData, id: `WO-${Math.floor(6000 + Math.random() * 1000)}` };
    setData([entry, ...data]);
  };

  return (
    <div className="data-page">
      <PageHeader title="Work Orders" icon={FileText} count={data.length} onAdd={() => setIsModalOpen(true)} />
      <div className="table-card mt-24">
        <table>
          <thead>
            <tr><th>Order ID</th><th>Part Number</th><th>Quantity</th><th>Due Date</th><th>Status</th><th>Priority</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {data.map(wo => (
              <tr key={wo.id}>
                <td className="bold">{wo.id}</td><td>{wo.part}</td><td>{wo.qty}</td><td>{wo.dueDate}</td>
                <td><span className="badge badge-info">{wo.status}</span></td>
                <td><span className={`priority priority-${wo.priority?.toLowerCase()}`}>{wo.priority}</span></td>
                <td><button className="icon-btn"><MoreVertical size={18} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddRecordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} title="Work Order" fields={fields} />
    </div>
  );
};

export const QualityLogsPage = () => {
  const [data, setData] = useState(qualityLogs);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fields = [
    { name: 'type', label: 'Log Type', type: 'select', options: ['NCR', 'CAPA'] },
    { name: 'severity', label: 'Severity', type: 'select', options: ['Minor', 'Major', 'Critical'] },
    { name: 'status', label: 'Status', type: 'select', options: ['Open', 'Investigating', 'Closed', 'Resolved', 'Escalated', 'Pending Review', 'Draft'] },
    { name: 'source', label: 'Source', placeholder: 'e.g. Line B' },
    { name: 'owner', label: 'Owner', placeholder: 'e.g. John Smith' }
  ];

  const handleSave = (newData) => {
    const entry = { ...newData, id: `${newData.type || 'LOG'}-${Math.floor(900 + Math.random() * 100)}`, date: new Date().toISOString().split('T')[0] };
    setData([entry, ...data]);
  };

  return (
    <div className="data-page">
      <PageHeader title="NCR / CAPA" icon={AlertCircle} count={data.length} onAdd={() => setIsModalOpen(true)} />
      <div className="table-card mt-24">
        <table>
          <thead>
            <tr><th>ID</th><th>Type</th><th>Severity</th><th>Status</th><th>Date</th><th>Source</th><th>Owner</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {data.map(log => (
              <tr key={log.id}>
                <td className="bold">{log.id}</td><td>{log.type}</td>
                <td><span className={`badge badge-${log.severity === 'Critical' ? 'danger' : 'warning'}`}>{log.severity}</span></td>
                <td><span className="badge badge-info">{log.status}</span></td><td>{log.date}</td><td>{log.source}</td><td>{log.owner || '-'}</td>
                <td><button className="icon-btn"><MoreVertical size={18} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddRecordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} title="Quality Log" fields={fields} />
    </div>
  );
};

export const SuppliersPage = () => {
  const [data, setData] = useState(suppliersData);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fields = [
    { name: 'name', label: 'Supplier Name', placeholder: 'Company Name' },
    { name: 'category', label: 'Category', placeholder: 'Electronics, Raw, etc.' },
    { name: 'rating', label: 'Rating (1-5)', type: 'number', placeholder: '5.0' },
    { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Under Review', 'Inactive'] }
  ];

  const handleSave = (newData) => {
    const entry = { ...newData, id: `SUP-${Math.floor(500 + Math.random() * 500)}` };
    setData([entry, ...data]);
  };

  return (
    <div className="data-page">
      <PageHeader title="Suppliers" icon={UserCheck} count={data.length} onAdd={() => setIsModalOpen(true)} />
      <div className="table-card mt-24">
        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Category</th><th>Rating</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {data.map(s => (
              <tr key={s.id}>
                <td className="bold">{s.id}</td><td>{s.name}</td><td>{s.category}</td>
                <td>
                  <div className="rating">
                    <span className="rating-value">{s.rating}</span>
                    <div className="rating-bar"><div className="rating-fill" style={{ width: `${(s.rating/5)*100}%` }}></div></div>
                  </div>
                </td>
                <td><span className={`badge badge-${s.status === 'Active' ? 'success' : 'warning'}`}>{s.status}</span></td>
                <td><button className="icon-btn"><MoreVertical size={18} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddRecordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} title="Supplier" fields={fields} />
    </div>
  );
};

export const ShipmentsPage = () => {
  const [data, setData] = useState(shipmentsData);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fields = [
    { name: 'destination', label: 'Destination', placeholder: 'City / Hub' },
    { name: 'method', label: 'Method', type: 'select', options: ['Air', 'Sea', 'Land', 'Rail'] },
    { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'In Transit', 'Departed', 'Arrived'] },
    { name: 'eta', label: 'ETA Date', type: 'date' }
  ];

  const handleSave = (newData) => {
    const entry = { ...newData, id: `SHP-${Math.floor(2000 + Math.random() * 8000)}` };
    setData([entry, ...data]);
  };

  return (
    <div className="data-page">
      <PageHeader title="Shipments" icon={Truck} count={data.length} onAdd={() => setIsModalOpen(true)} />
      <div className="table-card mt-24">
        <table>
          <thead>
            <tr><th>ID</th><th>Destination</th><th>Method</th><th>Status</th><th>ETA</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {data.map(ship => (
              <tr key={ship.id}>
                <td className="bold">{ship.id}</td><td>{ship.destination}</td><td>{ship.method}</td>
                <td><span className="badge badge-info">{ship.status}</span></td><td>{ship.eta}</td>
                <td><button className="icon-btn"><MoreVertical size={18} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddRecordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} title="Shipment" fields={fields} />
    </div>
  );
};

export const InventoryPage = () => {
  const [data, setData] = useState(inventoryData);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fields = [
    { name: 'item', label: 'Item Name', placeholder: 'Name' },
    { name: 'stock', label: 'Stock Level', type: 'number', placeholder: '0' },
    { name: 'unit', label: 'Unit', placeholder: 'pcs, kg, etc.' },
    { name: 'location', label: 'Location', placeholder: 'Wh-Section' },
    { name: 'reorder', label: 'Reorder Point', type: 'number', placeholder: '10' }
  ];

  const handleSave = (newData) => {
    const entry = { ...newData, id: `INV-${Math.floor(500 + Math.random() * 500)}` };
    setData([entry, ...data]);
  };

  return (
    <div className="data-page">
      <PageHeader title="Inventory" icon={Package} count={data.length} onAdd={() => setIsModalOpen(true)} />
      <div className="table-card mt-24">
        <table>
          <thead>
            <tr><th>ID</th><th>Item</th><th>Stock Level</th><th>Unit</th><th>Location</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {data.map(inv => (
              <tr key={inv.id}>
                <td className="bold">{inv.id}</td><td>{inv.item}</td><td>{inv.stock}</td><td>{inv.unit}</td><td>{inv.location}</td>
                <td>
                  <span className={`badge badge-${inv.stock > inv.reorder ? 'success' : 'danger'}`}>
                    {inv.stock > inv.reorder ? 'In Stock' : 'Low Stock'}
                  </span>
                </td>
                <td><button className="icon-btn"><MoreVertical size={18} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddRecordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} title="Inventory Item" fields={fields} />
    </div>
  );
};

export const RMAPage = () => {
  const [data, setData] = useState(rmaData);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fields = [
    { name: 'customer', label: 'Customer Name', placeholder: 'Client' },
    { name: 'reason', label: 'Reason', placeholder: 'Defect, wrong item, etc.' },
    { name: 'status', label: 'Status', type: 'select', options: ['Received', 'Inspecting', 'Processed', 'Refunded'] }
  ];

  const handleSave = (newData) => {
    const entry = { ...newData, id: `RMA-${Math.floor(800 + Math.random() * 200)}`, date: new Date().toISOString().split('T')[0] };
    setData([entry, ...data]);
  };

  return (
    <div className="data-page">
      <PageHeader title="RMA" icon={ShoppingCart} count={data.length} onAdd={() => setIsModalOpen(true)} />
      <div className="table-card mt-24">
        <table>
          <thead>
            <tr><th>RMA ID</th><th>Customer</th><th>Reason</th><th>Status</th><th>Date</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {data.map(rma => (
              <tr key={rma.id}>
                <td className="bold">{rma.id}</td><td>{rma.customer}</td><td>{rma.reason}</td>
                <td><span className="badge badge-warning">{rma.status}</span></td><td>{rma.date}</td>
                <td><button className="icon-btn"><MoreVertical size={18} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AddRecordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} title="RMA" fields={fields} />
    </div>
  );
};
