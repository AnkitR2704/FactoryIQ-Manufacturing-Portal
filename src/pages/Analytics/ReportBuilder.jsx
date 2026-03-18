import React, { useState } from 'react';
import { Filter, Download, FileSpreadsheet, FileIcon, Search, ChevronDown, Save } from 'lucide-react';
import { recentOrders } from '../../utils/mockData';
import '../../styles/Components.css';

const ReportBuilder = () => {
  const [filter, setFilter] = useState('');
  
  return (
    <div className="report-builder">
      <div className="filter-panel">
        <div className="filter-group">
          <label>Program</label>
          <div className="select-container">
            <select><option>All Programs</option><option>A320 Neo</option><option>737 Max</option></select>
            <ChevronDown size={14} />
          </div>
        </div>
        <div className="filter-group">
          <label>Date Range</label>
          <div className="select-container">
            <select><option>Last 30 Days</option><option>Last Quarter</option><option>Year to Date</option></select>
            <ChevronDown size={14} />
          </div>
        </div>
        <div className="filter-group">
          <label>Supplier</label>
          <div className="select-container">
            <select><option>All Suppliers</option><option>Precision Alloys</option><option>Global Logistics</option></select>
            <ChevronDown size={14} />
          </div>
        </div>
        <div className="filter-group">
          <label>Site</label>
          <div className="select-container">
            <select><option>All Sites</option><option>Plant A</option><option>Plant B</option></select>
            <ChevronDown size={14} />
          </div>
        </div>
        <div className="export-actions">
          <button className="icon-btn-text"><Save size={18} /> Save View</button>
          <button className="icon-btn-text primary"><Download size={18} /> PDF</button>
          <button className="icon-btn-text primary"><FileSpreadsheet size={18} /> Excel</button>
        </div>
      </div>

      <div className="table-card mt-24">
        <div className="table-header-row">
          <div className="search-bar w-300">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Search reports..." 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)} 
            />
          </div>
          <div className="saved-views">
            <div className="select-container">
              <select><option>Select Saved View</option><option>Quality Summary</option><option>Production Backlog</option></select>
              <ChevronDown size={14} />
            </div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Report ID</th>
              <th>Name</th>
              <th>Generated Date</th>
              <th>Author</th>
              <th>Status</th>
              <th>Format</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5].map(i => (
              <tr key={i}>
                <td>REP-00{i}</td>
                <td>Monthly Performance Review - Q1 2026</td>
                <td>2026-02-2{i}</td>
                <td>Sarah Chen</td>
                <td><span className="badge badge-success">Completed</span></td>
                <td><FileIcon size={18} /> PDF</td>
                <td><button className="icon-btn"><Download size={18} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportBuilder;
