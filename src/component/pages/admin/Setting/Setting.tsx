import React from "react";
import AdminLayout from "../../../layout/AdminLayout";
import { useNavigate } from "react-router-dom";

const Setting = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("user_name");
    navigate("/login");
  };
  return (
    <AdminLayout>
      <button className="btn" onClick={handleLogout}>
        logout
      </button>
    </AdminLayout>
  );
};

export default Setting;
