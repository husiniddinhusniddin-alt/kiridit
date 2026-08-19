import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';

export const CustomerProtectedRoute = () => {
  const { isCustomerLoggedIn } = useAuthStore();

  if (!isCustomerLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};
