import React, { useState } from 'react';
import { Factory, Plus, TrendingUp, AlertTriangle, CheckCircle2, Play, Pause, CheckCircle } from 'lucide-react';
import { productionOrders } from '../../utils/mockData';
import Modal from '../../components/Modal';
import '../../styles/Components.css';

const ProductionPage = () => {
  const [orders, setOrders] = useState(productionOrders);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newOrder, setNewOrder] = useState({
    id: '',
    item: '',
    quantity: '',
    line: 'Line A',
    status: 'Planned',
    efficiency: '-'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewOrder({ ...newOrder, [name]: value });
  };

  const handleAddOrder = (e) => {
    e.preventDefault();
    const id = `PO-${Math.floor(Math.random() * 900) + 100}`;
    const orderToAdd = { ...newOrder, id };
    setOrders([orderToAdd, ...orders]);
    setIsModalOpen(false);
    setNewOrder({
      id: '',
      item: '',
      quantity: '',
      line: 'Line A',
      status: 'Planned',
      efficiency: '-'
    });
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Running': return <span className="badge badge-success">Running</span>;
      case 'Setup': return <span className="badge badge-warning">Setup</span>;
      case 'Completed': return <span className="badge badge-info">Completed</span>;
      case 'Planned': return <span className="badge">Planned</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Running': return <Play size={16} className="trend-up" />;
      case 'Setup': return <Pause size={16} className="trend-down" />;
      case 'Completed': return <CheckCircle size={16} className="trend-up" />;
      default: return null;
    }
  };

  return (
    <div className="content-body">
      <div className="data-page-header">
        <div className="header-left">
          <div className="icon-badge">
            <Factory size={24} />
          </div>
          <div>
            <h1>Production Management</h1>
            <p className="total-count">{orders.length} Total Orders Active</p>
          </div>
        </div>
        <button className="primary-btn" onClick={() => setIsModalOpen(true)}>
          <Plus size={20} />
          <span>Add Production Order</span>
        </button>
      </div>

      <div className="kpi-grid mt-24">
        <div className="kpi-card">
          <div className="kpi-title">Current Throughput</div>
          <div className="kpi-value">142 units/hr</div>
          <div className="kpi-footer">
            <TrendingUp size={16} className="trend-up" />
            <span className="trend-up">+5.2% from avg</span>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-title">Active Lines</div>
          <div className="kpi-value">8 / 10</div>
          <div className="kpi-footer">
            <span className="trend-up">80% Utilization</span>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-title">Quality Yield</div>
          <div className="kpi-value">99.2%</div>
          <div className="kpi-footer">
            <CheckCircle2 size={16} className="trend-up" />
            <span className="trend-up">Above target</span>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-title">Downtime Incidents</div>
          <div className="kpi-value">2</div>
          <div className="kpi-footer">
            <AlertTriangle size={16} className="trend-down" />
            <span className="trend-down">Line B Maintenance</span>
          </div>
        </div>
      </div>

      <div className="table-card mt-24">
        <h3>Live Production Orders</h3>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Item / Part</th>
              <th>Quantity</th>
              <th>Production Line</th>
              <th>Status</th>
              <th>OEE Efficiency</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td style={{ fontWeight: 600 }}>{order.id}</td>
                <td>{order.item}</td>
                <td>{order.quantity}</td>
                <td>{order.line}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {getStatusIcon(order.status)}
                    {getStatusBadge(order.status)}
                  </div>
                </td>
                <td style={{ fontWeight: 500, color: order.efficiency !== '-' ? 'var(--primary)' : 'inherit' }}>
                  {order.efficiency}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Add Production Order"
      >
        <form onSubmit={handleAddOrder} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Item / Part Name</label>
            <input 
              type="text" 
              name="item" 
              value={newOrder.item} 
              onChange={handleInputChange}
              placeholder="e.g. Turbine Blade"
              required
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', outline: 'none' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Quantity</label>
            <input 
              type="number" 
              name="quantity" 
              value={newOrder.quantity} 
              onChange={handleInputChange}
              placeholder="e.g. 100"
              required
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', outline: 'none' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 600 }}>Production Line</label>
            <select 
              name="line" 
              value={newOrder.line} 
              onChange={handleInputChange}
              style={{ padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', outline: 'none' }}
            >
              <option value="Line A">Line A</option>
              <option value="Line B">Line B</option>
              <option value="Line C">Line C</option>
              <option value="Line D">Line D</option>
            </select>
          </div>
          <button 
            type="submit" 
            className="primary-btn" 
            style={{ marginTop: '12px', justifyContent: 'center' }}
          >
            Create Production Order
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default ProductionPage;
