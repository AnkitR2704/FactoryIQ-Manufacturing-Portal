import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend
} from 'recharts';
import { ArrowUpRight, ArrowDownRight, MoreHorizontal } from 'lucide-react';
import { kpiData, productionData, qualityData, recentOrders } from '../../utils/mockData';
import '../../styles/Components.css';

const KPICard = ({ item }) => {
  const isUp = item.trend.startsWith('+');
  return (
    <div className="kpi-card">
      <div className="kpi-title">{item.title}</div>
      <div className="kpi-value">{item.value}</div>
      <div className="kpi-footer">
        <span className={isUp ? 'trend-up' : 'trend-down'}>
          {isUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          {item.trend}
        </span>
        <span className="text-muted">vs last month</span>
      </div>
    </div>
  );
};

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <div className="kpi-grid">
        {kpiData.map(kpi => (
          <KPICard key={kpi.id} item={kpi} />
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="chart-card">
          <h3>Production Performance</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <AreaChart data={productionData}>
                <defs>
                  <linearGradient id="colorOutput" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="output" stroke="var(--primary)" fillOpacity={1} fill="url(#colorOutput)" strokeWidth={2} />
                <Area type="monotone" dataKey="target" stroke="#94a3b8" fill="transparent" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <h3>Quality Defects by Month</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={qualityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '8px', border: 'none'}} />
                <Bar dataKey="defects" fill="var(--danger)" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="table-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h3>Recent Program Activity</h3>
          <button className="icon-btn"><MoreHorizontal size={20} /></button>
        </div>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Program</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Completion</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map(order => (
              <tr key={order.id}>
                <td style={{ fontWeight: 500 }}>{order.id}</td>
                <td>{order.program}</td>
                <td>
                  <span className={`badge badge-${
                    order.status === 'Completed' ? 'success' : 
                    order.status === 'In Progress' ? 'info' : 
                    order.status === 'Delayed' ? 'danger' : 'warning'
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td>{order.priority}</td>
                <td style={{ width: 200 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${order.completion}%` }}></div>
                    </div>
                    <span style={{ fontSize: '0.8rem', minWidth: 35 }}>{order.completion}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
