import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

import LoginPage    from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

import AdminDashboard    from './pages/AdminDashboard';
import CargoPage         from './pages/CargoPage';
import DriversPage       from './pages/DriversPage';
import TrackPage         from './pages/TrackPage';
import NotificationsPage from './pages/NotificationsPage';

import DriverDashboard  from './pages/DriverDashboard';
import DriverDeliveries from './pages/DriverDeliveries';

import CustomerDashboard   from './pages/CustomerDashboard';
import CustomerMyShipments from './pages/CustomerMyShipments';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"         element={<Navigate to="/login" replace />} />
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* ADMIN */}
        <Route path="/admin/dashboard"     element={<ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/cargo"         element={<ProtectedRoute role="ADMIN"><CargoPage /></ProtectedRoute>} />
        <Route path="/admin/drivers"       element={<ProtectedRoute role="ADMIN"><DriversPage /></ProtectedRoute>} />
        <Route path="/admin/track"         element={<ProtectedRoute role="ADMIN"><TrackPage /></ProtectedRoute>} />
        <Route path="/admin/notifications" element={<ProtectedRoute role="ADMIN"><NotificationsPage /></ProtectedRoute>} />

        {/* DRIVER */}
        <Route path="/driver/dashboard"     element={<ProtectedRoute role="DRIVER"><DriverDashboard /></ProtectedRoute>} />
        <Route path="/driver/deliveries"    element={<ProtectedRoute role="DRIVER"><DriverDeliveries /></ProtectedRoute>} />
        <Route path="/driver/notifications" element={<ProtectedRoute role="DRIVER"><NotificationsPage /></ProtectedRoute>} />

        {/* CUSTOMER */}
        <Route path="/customer/dashboard" element={<ProtectedRoute role="CUSTOMER"><CustomerDashboard /></ProtectedRoute>} />
        <Route path="/customer/track"     element={<ProtectedRoute role="CUSTOMER"><TrackPage /></ProtectedRoute>} />
        <Route path="/customer/my-cargo"  element={<ProtectedRoute role="CUSTOMER"><CustomerMyShipments /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
