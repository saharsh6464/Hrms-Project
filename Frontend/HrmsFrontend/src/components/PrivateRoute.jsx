import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const isAuthenticated = () => {
  const userData = sessionStorage.getItem("userData");
  if (!userData) return false;
  try {
    const parsed = JSON.parse(userData);
    return !!parsed.jwt;
  } catch {
    return false;
  }
};

const PrivateRoute = () => {
  return isAuthenticated() ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;