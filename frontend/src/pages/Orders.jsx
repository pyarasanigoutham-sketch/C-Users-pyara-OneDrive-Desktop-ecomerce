import React from 'react';
import { Navigate } from 'react-router-dom';

const Orders = () => {
  // Simple redirect to the Dashboard since Orders are handled there via tabs natively
  return <Navigate to="/dashboard" replace />;
};

export default Orders;
