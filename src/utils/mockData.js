export const kpiData = [
  { id: 1, title: 'Overall Efficiency', value: '84.2%', trend: '+2.5%', status: 'success' },
  { id: 2, title: 'Production Volume', value: '1,240', trend: '+12%', status: 'success' },
  { id: 3, title: 'Quality Rate', value: '98.8%', trend: '-0.2%', status: 'warning' },
  { id: 4, title: 'Down Time', value: '12h 45m', trend: '-5%', status: 'success' },
];

export const analyticsKPIs = [
  { id: 1, title: 'On-Time Delivery', value: '94.5%', trend: '+1.2%', risk: 'Low' },
  { id: 2, title: 'Quality Trend (DPU)', value: '0.012', trend: '-5%', risk: 'Low' },
  { id: 3, title: 'Capacity Utilization', value: '88.2%', trend: '+2.1%', risk: 'Medium' },
  { id: 4, title: 'Service Level (SLA)', value: '99.1%', trend: '+0.4%', risk: 'Low' },
];

export const executiveTrendData = [
  { month: 'Jan', delivery: 92, quality: 98, capacity: 85 },
  { month: 'Feb', delivery: 93, quality: 97, capacity: 86 },
  { month: 'Mar', delivery: 91, quality: 99, capacity: 88 },
  { month: 'Apr', delivery: 95, quality: 98, capacity: 90 },
  { month: 'May', delivery: 94, quality: 98, capacity: 88 },
  { month: 'Jun', delivery: 96, quality: 99, capacity: 92 },
];

export const integrationSystems = [
  { id: 'erp', name: 'ERP System', status: 'Connected', health: 'Healthy', lastSync: '2 mins ago', icon: 'Database' },
  { id: 'mes', name: 'MES (Shop Floor)', status: 'Syncing', health: 'Healthy', lastSync: '30 secs ago', icon: 'Cpu' },
  { id: 'plm', name: 'PLM (Engineering)', status: 'Connected', health: 'Healthy', lastSync: '1 hour ago', icon: 'Layers' },
  { id: 'qms', name: 'Quality Management', status: 'Error', health: 'Critical', lastSync: '4 hours ago', icon: 'ShieldCheck' },
  { id: 'wms', name: 'Warehouse Mgmt', status: 'Connected', health: 'Warning', lastSync: '15 mins ago', icon: 'Package' },
];

export const programsData = [
  { id: 'PRG-101', name: 'NextGen Turbine', manager: 'Sarah Chen', budget: '$4.2M', status: 'Active', progress: 75 },
  { id: 'PRG-102', name: 'Solar Array V2', manager: 'Mike Ross', budget: '$1.8M', status: 'Planning', progress: 15 },
  { id: 'PRG-103', name: 'DeepSea Probe', manager: 'Elena Vance', budget: '$12.5M', status: 'On Hold', progress: 45 },
];

export const workOrders = [
  { id: 'WO-5501', part: 'Fan Blade X1', qty: 50, dueDate: '2026-03-15', status: 'In Production', priority: 'High' },
  { id: 'WO-5502', part: 'Housing Alpha', qty: 12, dueDate: '2026-03-20', status: 'Scheduled', priority: 'Medium' },
  { id: 'WO-5503', part: 'Control Unit', qty: 100, dueDate: '2026-03-10', status: 'Completed', priority: 'Low' },
];

export const qualityLogs = [
  { id: 'NCR-882', type: 'NCR', severity: 'Major', status: 'Open', date: '2026-02-25', source: 'Line A', owner: 'John Smith' },
  { id: 'CAPA-441', type: 'CAPA', severity: 'Critical', status: 'Investigating', date: '2026-02-20', source: 'Supplier X', owner: 'Sarah Chen' },
  { id: 'NCR-883', type: 'NCR', severity: 'Minor', status: 'Resolved', date: '2026-02-27', source: 'Line C', owner: 'Mike Ross' },
  { id: 'NCR-884', type: 'NCR', severity: 'Major', status: 'Pending Review', date: '2026-02-28', source: 'Warehouse', owner: 'David Brown' },
  { id: 'CAPA-442', type: 'CAPA', severity: 'Major', status: 'Open', date: '2026-03-01', source: 'Line B', owner: 'Emily White' },
  { id: 'NCR-885', type: 'NCR', severity: 'Minor', status: 'Draft', date: '2026-03-01', source: 'Inbound Inspection', owner: 'Linda Wu' },
  { id: 'NCR-886', type: 'NCR', severity: 'Critical', status: 'Escalated', date: '2026-02-26', source: 'Supplier Y', owner: 'James Wilson' },
];

export const suppliersData = [
  { id: 'SUP-001', name: 'Precision Alloys', category: 'Raw Materials', rating: 4.8, status: 'Active' },
  { id: 'SUP-002', name: 'Global Logistics', category: 'Transportation', rating: 4.2, status: 'Active' },
  { id: 'SUP-003', name: 'TechComponent Inc', category: 'Electronics', rating: 3.5, status: 'Under Review' },
];

export const shipmentsData = [
  { id: 'SHP-990', destination: 'Berlin Hub', method: 'Air', status: 'In Transit', eta: '2026-03-01' },
  { id: 'SHP-991', destination: 'Singapore Port', method: 'Sea', status: 'Departed', eta: '2026-03-15' },
];

export const inventoryData = [
  { id: 'INV-001', item: 'Titanium Rod', stock: 450, unit: 'pcs', location: 'Wh-A1', reorder: 100 },
  { id: 'INV-002', item: 'Sealant G-45', stock: 85, unit: 'liters', location: 'Wh-C4', reorder: 150 },
];

export const rmaData = [
  { id: 'RMA-771', customer: 'AeroGroup', reason: 'Defective Sensor', status: 'Received', date: '2026-02-26' },
];

export const productionOrders = [
  { id: 'PO-001', item: 'Turbine Blade', quantity: 50, line: 'Line A', status: 'Running', efficiency: '92%' },
  { id: 'PO-002', item: 'Main Bearing', quantity: 20, line: 'Line B', status: 'Setup', efficiency: '85%' },
  { id: 'PO-003', item: 'Fuel Nozzle', quantity: 100, line: 'Line C', status: 'Completed', efficiency: '98%' },
  { id: 'PO-004', item: 'Outer Casing', quantity: 5, line: 'Line A', status: 'Planned', efficiency: '-' },
];

export const supplyChainShipments = [
  { id: 'SHP-101', supplier: 'Precision Alloys', item: 'Titanium Ingot', eta: '2026-03-05', status: 'In Transit', origin: 'Germany' },
  { id: 'SHP-102', supplier: 'TechComponent Inc', item: 'Control Chips', eta: '2026-03-02', status: 'Delayed', origin: 'Taiwan' },
  { id: 'SHP-103', supplier: 'Global Logistics', item: 'Sealant G-45', eta: '2026-02-28', status: 'Processing', origin: 'USA' },
];

export const productionData = [
  { name: 'Mon', output: 4000, target: 4400 },
  { name: 'Tue', output: 3000, target: 3200 },
  { name: 'Wed', output: 2000, target: 2400 },
  { name: 'Thu', output: 2780, target: 2800 },
  { name: 'Fri', output: 1890, target: 2000 },
  { name: 'Sat', output: 2390, target: 2500 },
  { name: 'Sun', output: 3490, target: 3500 },
];

export const qualityData = [
  { name: 'Jan', defects: 12 },
  { name: 'Feb', defects: 19 },
  { name: 'Mar', defects: 3 },
  { name: 'Apr', defects: 5 },
  { name: 'May', defects: 2 },
  { name: 'Jun', defects: 3 },
];

export const recentOrders = [
  { id: 'ORD-001', program: 'A320 Neo', status: 'In Progress', priority: 'High', completion: 65 },
  { id: 'ORD-002', program: '737 Max', status: 'Completed', priority: 'Medium', completion: 100 },
  { id: 'ORD-003', program: 'A350 XWB', status: 'Delayed', priority: 'Critical', completion: 45 },
  { id: 'ORD-004', program: '787 Dreamliner', status: 'Planning', priority: 'Low', completion: 10 },
  { id: 'ORD-005', program: 'C919', status: 'In Progress', priority: 'High', completion: 80 },
];
