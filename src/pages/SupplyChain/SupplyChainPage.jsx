import React, { useState } from 'react';
import { Truck, Plus, Package, Clock, ShieldCheck, MapPin, Search } from 'lucide-react';
import { supplyChainShipments } from '../../utils/mockData';
import Modal from '../../components/Modal';
import '../../styles/Components.css';

const SupplyChainPage = () => {
  const [shipments, setShipments] = useState(supplyChainShipments);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newShipment, setNewShipment] = useState({
    supplier: '',
    item: '',
    eta: '',
    status: 'Processing',
    origin: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewShipment({ ...newShipment, [name]: value });
  };

  const handleAddShipment = (e) => {
    e.preventDefault();
    const id = `SHP-${Math.floor(Math.random() * 900) + 100}`;
    const shipmentToAdd = { ...newShipment, id };
    setShipments([shipmentToAdd, ...shipments]);
    setIsModalOpen(false);
    setNewShipment({
      supplier: '',
      item: '',
      eta: '',
      status: 'Processing',
      origin: ''
    });
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'In Transit': return <span className="badge badge-info">In Transit</span>;
      case 'Delayed': return <span className="badge badge-danger">Delayed</span>;
      case 'Processing': return <span className="badge badge-warning">Processing</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  return (
    <div className="content-body">
      <div className="data-page-header">
        <div className="header-left">
          <div className="icon-badge">
            <Truck size={24} />
          </div>
          <div>
            <h1>Supply Chain Logistics</h1>
            <p className="total-count">{shipments.length} Active Shipments Tracking</p>
          </div>
        </div>
        <button className="primary-btn" onClick={() => setIsModalOpen(true)}>
          <Plus size={20} />
          <span>Add New Shipment</span>
        </button>
      </div>

      <div className="kpi-grid mt-24">
        <div className="kpi-card">
          <div className="kpi-title">On-Time Delivery Rate</div>
          <div className="kpi-value">94.5%</div>
          <div className="kpi-footer">
            <Clock size={16} className="trend-up" />
            <span className="trend-up">+0.5% this month</span>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-title">Active Suppliers</div>
          <div className="kpi-value">124</div>
          <div className="kpi-footer">
            <ShieldCheck size={16} className="trend-up" />
            <span className="trend-up">98% Verified</span>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-title">Total Logistics Cost</div>
          <div className="kpi-value">$240.2k</div>
          <div className="kpi-footer">
            <span className="trend-down">-12.5% vs budget</span>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-title">Average Transit Time</div>
          <div className="kpi-value">4.2 Days</div>
          <div className="kpi-footer">
            <MapPin size={16} />
            <span>Target: 4.5 Days</span>
          </div>
        </div>
      </div>

      <div className="table-card mt-24">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3>Global Shipment Tracker</h3>
          <div className="search-bar" style={{ width: '280px', margin: 0, padding: '8px 16px' }}>
            <Search size={18} color="var(--text-muted)" />
            <input type="text" placeholder="Search shipments..." />
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Shipment ID</th>
              <th>Supplier</th>
              <th>Item(s)</th>
              <th>Origin</th>
              <th>ETA</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {shipments.map((shipment) => (
              <tr key={shipment.id}>
                <td style={{ fontWeight: 600 }}>{shipment.id}</td>
                <td>{shipment.supplier}</td>
                <td>{shipment.item}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={14} color="var(--text-muted)" />
                    {shipment.origin}
                  </div>
                </td>
                <td>{shipment.eta}</td>
                <td>{getStatusBadge(shipment.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Add New Shipment"
      >
        <form onSubmit={handleAddShipment} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Supplier Name</label>
            <input 
              type="text" 
              name="supplier" 
              value={newShipment.supplier} 
              onChange={handleInputChange}
              placeholder="e.g. Precision Alloys"
              required
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', outline: 'none' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Item(s)</label>
            <input 
              type="text" 
              name="item" 
              value={newShipment.item} 
              onChange={handleInputChange}
              placeholder="e.g. Titanium Rods"
              required
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', outline: 'none' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Origin</label>
            <input 
              type="text" 
              name="origin" 
              value={newShipment.origin} 
              onChange={handleInputChange}
              placeholder="e.g. USA, Berlin"
              required
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', outline: 'none' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Estimated Delivery Date (ETA)</label>
            <input 
              type="date" 
              name="eta" 
              value={newShipment.eta} 
              onChange={handleInputChange}
              required
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', outline: 'none' }}
            />
          </div>
          <button 
            type="submit" 
            className="primary-btn" 
            style={{ marginTop: '12px', justifyContent: 'center' }}
          >
            Create Shipment Record
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default SupplyChainPage;
