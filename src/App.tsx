import { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
  </div>
);

// Admin pages
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminMerchantList = lazy(() => import('./pages/admin/MerchantList'));
const AdminMerchantForm = lazy(() => import('./pages/admin/MerchantForm'));
const AdminMerchantDetail = lazy(() => import('./pages/admin/MerchantDetail'));
const AdminDeliveryPersonList = lazy(() => import('./pages/admin/DeliveryPersonList'));
const AdminDeliveryPersonForm = lazy(() => import('./pages/admin/DeliveryPersonForm'));
const AdminDeliveryPersonDetail = lazy(() => import('./pages/admin/DeliveryPersonDetail'));
const AdminFinancialDashboard = lazy(() => import('./pages/admin/FinancialDashboard'));
const AdminInvoiceList = lazy(() => import('./pages/admin/InvoiceList'));
const AdminInvoiceDetail = lazy(() => import('./pages/admin/InvoiceDetail'));
const AdminSettlementList = lazy(() => import('./pages/admin/SettlementList'));

function App() {
  return (
    <Router basename="/Swapp-admin">
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/merchants" element={<AdminMerchantList />} />
          <Route path="/merchant/new" element={<AdminMerchantForm />} />
          <Route path="/merchant/:id" element={<AdminMerchantDetail />} />
          <Route path="/merchant/:id/edit" element={<AdminMerchantForm />} />
          <Route path="/delivery-persons" element={<AdminDeliveryPersonList />} />
          <Route path="/delivery-person/new" element={<AdminDeliveryPersonForm />} />
          <Route path="/delivery-person/:id" element={<AdminDeliveryPersonDetail />} />
          <Route path="/delivery-person/:id/edit" element={<AdminDeliveryPersonForm />} />
          <Route path="/finances" element={<AdminFinancialDashboard />} />
          <Route path="/invoices" element={<AdminInvoiceList />} />
          <Route path="/invoice/:id" element={<AdminInvoiceDetail />} />
          <Route path="/settlements" element={<AdminSettlementList />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
