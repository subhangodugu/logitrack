import React from 'react';
import { Navigate } from 'react-router-dom';
import { getUser } from '../auth';

// Wraps a page and checks if user is logged in + has the right role
// Usage: <ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute>
export default function ProtectedRoute({ children, role }) {
  const user = getUser();

  if (!user) return <Navigate to="/login" replace />;

  if (role && user.role !== role) {
    // Redirect to their own dashboard
    if (user.role === 'ADMIN')    return <Navigate to="/admin/dashboard" replace />;
    if (user.role === 'DRIVER')   return <Navigate to="/driver/dashboard" replace />;
    return <Navigate to="/customer/dashboard" replace />;
  }

  return children;
}
