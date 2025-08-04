import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = () => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const baseURL = useSelector((state) => state.user.baseURL);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/" />;
  }

  if (isAuthenticated && baseURL && location.pathname !== baseURL) {
    return <Navigate to={baseURL} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
