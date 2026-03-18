import React, { useState } from 'react';
import { 
  CheckCircle, AlertTriangle, Shield, Plus, 
  Search, Filter, MoreVertical, FileText,
  Activity, ClipboardCheck
} from 'lucide-react';
import '../../styles/Components.css';

const initialQualityData = [
  { id: 'QC-7821', part: 'Turbine Blade A-12', batch: 'B-902', inspector: 'John Smith', status: 'Passed', date: '2026-02-26', score: 98 },
  { id: 'QC-7822', part: 'Hydraulic Valve V-4', batch: 'B-899', inspector: 'Sarah Chen', status: 'Failed', date: '2026-02-25', score: 64 },
  { id: 'QC-7823', part: 'Control Module CM-9', batch: 'B-905', inspector: 'Mike Ross', status: 'Pending', date: '2026-02-27', score: 0 },
  { id: 'QC-7824', part: 'Fuel Injector FI-2', batch: 'B-901', inspector: 'Emily White', status: 'Passed', date: '2026-02-26', score: 95 },
  { id: 'QC-7825', part: 'Sealant G-45 Batch A', batch: 'B-910', inspector: 'David Brown', status: 'Passed', date: '2026-02-27', score: 92 },
  { id: 'QC-7826', part: 'Titanium Rod 10mm', batch: 'B-908', inspector: 'Linda Wu', status: 'Passed', date: '2026-02-28', score: 99 },
  { id: 'QC-7827', part: 'Pressure Sensor P-9', batch: 'B-895', inspector: 'James Wilson', status: 'Failed', date: '2026-02-24', score: 45 },
  { id: 'QC-7828', part: 'Cooling Fan CF-22', batch: 'B-912', inspector: 'Sarah Chen', status: 'Pending', date: '2026-03-01', score: 0 },
  { id: 'QC-7829', part: 'Wiring Harness WH-5', batch: 'B-915', inspector: 'John Smith', status: 'Passed', date: '2026-02-28', score: 94 },
  { id: 'QC-7830', part: 'Gasket Set GS-1', batch: 'B-903', inspector: 'Mike Ross', status: 'Passed', date: '2026-02-26', score: 97 },
  { id: 'QC-7831', part: 'Bearing Housing BH-4', batch: 'B-898', inspector: 'Emily White', status: 'Failed', date: '2026-02-23', score: 58 },
  { id: 'QC-7832', part: 'Drive Shaft DS-12', batch: 'B-907', inspector: 'David Brown', status: 'Passed', date: '2026-02-27', score: 91 },
];

const QualityPage = () => {
  const [data, setData] = useState(initialQualityData);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newEntry, setNewEntry] = useState({ part: '', batch: '', inspector: '', status: 'Pending' });

  const stats = {
    total: data.length,
    passed: data.filter(d => d.status === 'Passed').length,
    failed: data.filter(d => d.status === 'Failed').length,
    pending: data.filter(d => d.status === 'Pending').length,
  };

  const passRate = stats.total > 0 ? ((stats.passed / (stats.total - stats.pending)) * 100).toFixed(1) : 0;

  const handleAddEntry = (e) => {
    e.preventDefault();
    const entry = {
      ...newEntry,
      id: `QC-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0],
      score: newEntry.status === 'Passed' ? 90 + Math.floor(Math.random() * 10) : 0
    };
    setData([entry, ...data]);
    setShowModal(false);
    setNewEntry({ part: '', batch: '', inspector: '', status: 'Pending' });
  };

  const filteredData = data.filter(item => 
    item.part.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.batch.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="quality-page">
      <div className="section-header">
        <div className="header-left">
          <div className="icon-badge"><Shield size={24} /></div>
          <div>
            <h2>Quality Control</h2>
            <p className="total-count">{filteredData.length} Total Inspections</p>
          </div>
        </div>
        <button className="primary-btn" onClick={() => setShowModal(true)}>
          <Plus size={20} /> Add New Inspection
        </button>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="kpi-title">Pass Rate</span>
          <div className="kpi-value">{passRate}%</div>
          <div className="kpi-footer trend-up">
            <Activity size={14} /> Based on completed
          </div>
        </div>
        <div className="kpi-card">
          <span className="kpi-title">Failed Items</span>
          <div className="kpi-value">{stats.failed}</div>
          <div className="kpi-footer trend-down">
            <AlertTriangle size={14} /> {stats.failed > 5 ? 'High attention needed' : 'Within threshold'}
          </div>
        </div>
        <div className="kpi-card">
          <span className="kpi-title">Pending Reviews</span>
          <div className="kpi-value">{stats.pending}</div>
          <div className="kpi-footer">
            <ClipboardCheck size={14} /> Awaiting inspection
          </div>
        </div>
      </div>

      <div className="table-card">
        <div className="card-header">
          <h3>Recent Inspections</h3>
          <div className="header-actions">
            <div className="search-bar w-300">
              <Search size={18} />
              <input 
                type="text" 
                placeholder="Search parts or batches..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Part Name</th>
              <th>Batch ID</th>
              <th>Inspector</th>
              <th>Date</th>
              <th>Score</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.id}>
                <td className="font-bold">{item.id}</td>
                <td>{item.part}</td>
                <td>{item.batch}</td>
                <td>{item.inspector}</td>
                <td>{item.date}</td>
                <td>{item.score > 0 ? `${item.score}%` : '-'}</td>
                <td>
                  <span className={`badge badge-${
                    item.status === 'Passed' ? 'success' : 
                    item.status === 'Failed' ? 'danger' : 'warning'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <button className="icon-btn" onClick={() => alert(`Actions for ${item.id}`)}>
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Add New Quality Inspection</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleAddEntry}>
              <div className="modal-body">
                <div className="form-group-vertical">
                  <label>Part Name</label>
                  <input 
                    className="modal-input" 
                    required 
                    value={newEntry.part}
                    onChange={e => setNewEntry({...newEntry, part: e.target.value})}
                    placeholder="e.g. Engine Block X1"
                  />
                </div>
                <div className="form-group-vertical">
                  <label>Batch ID</label>
                  <input 
                    className="modal-input" 
                    required 
                    value={newEntry.batch}
                    onChange={e => setNewEntry({...newEntry, batch: e.target.value})}
                    placeholder="e.g. B-102"
                  />
                </div>
                <div className="form-group-vertical">
                  <label>Inspector</label>
                  <input 
                    className="modal-input" 
                    required 
                    value={newEntry.inspector}
                    onChange={e => setNewEntry({...newEntry, inspector: e.target.value})}
                    placeholder="Inspector Name"
                  />
                </div>
                <div className="form-group-vertical">
                  <label>Initial Status</label>
                  <select 
                    className="modal-input"
                    value={newEntry.status}
                    onChange={e => setNewEntry({...newEntry, status: e.target.value})}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Passed">Passed</option>
                    <option value="Failed">Failed</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="primary-btn">Save Inspection</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default QualityPage;
