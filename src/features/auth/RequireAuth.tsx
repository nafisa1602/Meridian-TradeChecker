import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/** Route wrapper: guests are sent to sign in, then back to the page they asked for. */
export const RequireAuth: React.FC = () => {
  const { user } = useAuth();
  const { pathname } = useLocation();
  if (!user) return <Navigate to="/sign-in" state={{ from: pathname }} replace />;
  return <Outlet />;
};
