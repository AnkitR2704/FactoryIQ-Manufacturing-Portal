import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RoleProvider } from './context/RoleContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard/Dashboard';
import ExecutiveAnalytics from './pages/Analytics/ExecutiveAnalytics';
import ReportBuilder from './pages/Analytics/ReportBuilder';
import CustomerDashboard from './pages/Customer/CustomerDashboard';
import Integrations from './pages/Integrations/Integrations';
import LoginPage from './modules/LoginPage';
import ProductionPage from './pages/Production/ProductionPage';
import QualityPage from './pages/Quality/QualityPage';
import SupplyChainPage from './pages/SupplyChain/SupplyChainPage';
import SettingsPage from './pages/SettingsPage';
import { 
  ProgramsPage, WorkOrdersPage, QualityLogsPage, SuppliersPage, 
  ShipmentsPage, InventoryPage, RMAPage 
} from './pages/Data/CoreDataPages';
import PlaceholderPage from './components/PlaceholderPage';

function App() {
  return (
    <RoleProvider>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Route */}
            <Route path="/" element={<LoginPage />} />

            {/* Protected Routes */}
            <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route path="dashboard" element={
                <ProtectedRoute allowedRoles={['Admin', 'Executive', 'Quality']}>
                  <Dashboard />
                </ProtectedRoute>
              } />
              
              <Route path="analytics">
                <Route path="executive" element={
                  <ProtectedRoute allowedRoles={['Admin', 'Executive']}>
                    <ExecutiveAnalytics />
                  </ProtectedRoute>
                } />
                <Route path="customer" element={
                  <ProtectedRoute allowedRoles={['Admin', 'Customer']}>
                    <CustomerDashboard />
                  </ProtectedRoute>
                } />
                <Route path="reports" element={
                  <ProtectedRoute allowedRoles={['Admin', 'Executive']}>
                    <ReportBuilder />
                  </ProtectedRoute>
                } />
              </Route>
              
              <Route path="integrations" element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <Integrations />
                </ProtectedRoute>
              } />
              
              <Route path="production" element={
                <ProtectedRoute allowedRoles={['Admin', 'Executive', 'Quality']}>
                  <ProductionPage />
                </ProtectedRoute>
              } />
              <Route path="quality" element={
                <ProtectedRoute allowedRoles={['Admin', 'Quality']}>
                  <QualityPage />
                </ProtectedRoute>
              } />
              <Route path="supply-chain" element={
                <ProtectedRoute allowedRoles={['Admin', 'Executive']}>
                  <SupplyChainPage />
                </ProtectedRoute>
              } />
              
              <Route path="data">
                <Route path="programs" element={<ProgramsPage />} />
                <Route path="work-orders" element={<WorkOrdersPage />} />
                <Route path="ncr-capa" element={<QualityLogsPage />} />
                <Route path="suppliers" element={<SuppliersPage />} />
                <Route path="shipments" element={<ShipmentsPage />} />
                <Route path="inventory" element={<InventoryPage />} />
                <Route path="rma" element={<RMAPage />} />
              </Route>

              <Route path="settings" element={<SettingsPage />} />
              <Route path="help" element={<PlaceholderPage title="Help Center" />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </RoleProvider>
  );
}

export default App;


