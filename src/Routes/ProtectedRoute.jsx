// components/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ allowedRoles, children }) => {
  const role = localStorage.getItem('userRole');
console.log("role",role)
  if (allowedRoles.includes(role)) {
    return children; // Access allowed
  } else {
    return <Navigate to="/unauthorized" />; // Or redirect to login
  }
};

export default ProtectedRoute;
