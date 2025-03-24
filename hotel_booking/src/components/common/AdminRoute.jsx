import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { FaSpinner } from 'react-icons/fa';

const AdminRoute = ({ children }) => {
  const { user, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <FaSpinner className="text-primary-600 h-12 w-12 animate-spin" />
      </div>
    );
  }

  if (!user || !isAdmin()) {
    return <Navigate to="/signin" replace />;
  }

  return children;
};

export default AdminRoute;
