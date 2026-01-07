import React from "react";
import { Outlet } from "react-router-dom";


const isAuthenticated = () => {
  const userDataStr = sessionStorage.getItem("userData");
  if (!userDataStr) return false;

  try {
    const userData = JSON.parse(userDataStr);
    const role = (userData.role || "").toLowerCase();
    const hasValidRole = role === "hr" || role === "admin";
    return hasValidRole && !!userData.jwt;
  } catch {
    return false;
  }
};

const AdminHrRoute = () => {
  return isAuthenticated() ? <Outlet /> : null;
};

export default AdminHrRoute;
