import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import cookies from 'js-cookie';
interface AdminProtectedRouteProps {
  children: ReactNode;
}

export default function AdminProtectedRoute({ children }: AdminProtectedRouteProps) {
  const token = cookies.get('token');

  if (!token || token === 'undefined') {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
