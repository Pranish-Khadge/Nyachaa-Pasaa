import React, { type JSX, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "./store";

const AdminRoute = ({ children }: { children: JSX.Element }) => {
  const currentUser = useSelector((state: RootState) => state.user.user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // wait until localStorage is checked
    setLoading(false);
  }, []);

  if (loading) {
    // show nothing or a loader while checking
    return <div className="text-center p-10">Loading...</div>;
  }

  if (!currentUser) {
    // Not logged in → send to login
    return <Navigate to="/login" replace />;
  }

  if (currentUser.role !== "admin") {
    // Logged in but not admin → block access
    return <Navigate to="/" replace />;
  }

  // ✅ User is admin → allow access
  return children;
};

export default AdminRoute;
