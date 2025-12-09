// src/app/router/PublicOnlyRoute.tsx
import React from 'react';
import { useAuthStore } from '../store/auth';
import { Navigate, Outlet } from 'react-router-dom';

interface PublicOnlyRouteProps {
  children?: React.ReactNode;
}

const PublicOnlyRoute: React.FC<PublicOnlyRouteProps> = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated());

  if (isAuthenticated) {
    // If authenticated, redirect to dashboard
    return <Navigate to="/dashboard" replace />;
  }

  return children ? children : <Outlet />;
};

export default PublicOnlyRoute;
