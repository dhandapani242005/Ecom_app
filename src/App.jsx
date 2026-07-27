import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';

// Layouts
import CustomerLayout from './layouts/CustomerLayout';
import AdminLayout from './layouts/AdminLayout';

// Customer Pages
import Home from './pages/customer/Home';
import Bikes from './pages/customer/Bikes';
import BikeDetail from './pages/customer/BikeDetail';
import Compare from './pages/customer/Compare';
import Wishlist from './pages/customer/Wishlist';
import DealerInfo from './pages/customer/DealerInfo';
import Profile from './pages/customer/Profile';

// Admin Pages
import Dashboard from './pages/admin/Dashboard';
import BikeManagement from './pages/admin/BikeManagement';
import CustomerManagement from './pages/admin/CustomerManagement';
import Reports from './pages/admin/Reports';
import Settings from './pages/admin/Settings';

export default function App() {
  return (
    <HelmetProvider>
      <AppProvider>
        <BrowserRouter>
          {/* SEO Helmet Defaults */}
          <Helmet>
            <title>Premium Certified Pre-Owned Two-Wheelers</title>
            <meta name="description" content="Shop certified second-hand bikes and scooters. Fully inspected with direct RTO transfer, low interest loans, and 1-year warranty." />
          </Helmet>

          {/* Toast Notification Container */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: '#FFFFFF',
                color: '#0F172A',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '12px 20px',
                fontSize: '13px',
                fontWeight: '600',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)'
              },
              success: {
                iconTheme: {
                  primary: '#2563EB',
                  secondary: '#FFFFFF',
                },
              },
              error: {
                iconTheme: {
                  primary: '#EF4444',
                  secondary: '#FFFFFF',
                },
              },
            }}
          />

          <Routes>
            {/* Customer Marketplace / Storefront routes */}
            <Route path="/" element={<CustomerLayout />}>
              <Route index element={<Home />} />
              <Route path="bikes" element={<Bikes />} />
              <Route path="bikes/:id" element={<BikeDetail />} />
              <Route path="compare" element={<Compare />} />
              <Route path="wishlist" element={<Wishlist />} />
              <Route path="dealer-info" element={<DealerInfo />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            {/* Hidden direct catalog management route */}
            <Route path="/manage_catlog" element={<AdminLayout />}>
              <Route index element={<BikeManagement />} />
            </Route>

            {/* Admin Dealer Management System routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="bikes" element={<BikeManagement />} />
              <Route path="customers" element={<CustomerManagement />} />
              <Route path="reports" element={<Reports />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            {/* Catch-all fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </HelmetProvider>
  );
}
