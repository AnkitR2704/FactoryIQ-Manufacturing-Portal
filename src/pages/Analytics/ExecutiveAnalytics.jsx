import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from 'recharts';
import { ShieldCheck, AlertTriangle, Info } from 'lucide-react';
import { analyticsKPIs, executiveTrendData } from '../../utils/mockData';
import '../../styles/Components.css';

const ExecutiveAnalytics = () => {
  return (
    <div className="analytics-container">
      <div className="kpi-grid">
        {analyticsKPIs.map(kpi => (
          <div key={kpi.id} className="kpi-card">
            <div className="kpi-title">{kpi.title}</div>
            <div className="kpi-value">{kpi.value}</div>
            <div className="kpi-footer">
              <span className={`risk-badge risk-${kpi.risk.toLowerCase()}`}>
                {kpi.risk === 'Low' ? <ShieldCheck size={14} /> : <AlertTriangle size={14} />}
                {kpi.risk} Risk
              </span>
              <span className="trend-up">{kpi.trend}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="chart-card">
          <h3>Delivery & Quality Trends</h3>
          <div style={{ width: '100%', height: 350 }}>
            <ResponsiveContainer>
              <LineChart data={executiveTrendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} domain={[80, 100]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="delivery" stroke="var(--primary)" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} name="On-Time Delivery %" />
                <Line type="monotone" dataKey="quality" stroke="var(--success)" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} name="Quality Rate %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="chart-card">
          <h3>Capacity Utilization</h3>
          <div style={{ width: '100%', height: 350 }}>
            <ResponsiveContainer>
              <AreaChart data={executiveTrendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} domain={[50, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="capacity" stroke="var(--warning)" fill="var(--warning)" fillOpacity={0.1} strokeWidth={2} name="Utilization %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecutiveAnalytics;
