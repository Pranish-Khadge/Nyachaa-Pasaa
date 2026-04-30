import React from "react";
import AdminNav from "../Navigation/AdminNav";

interface AdminLayoutChildren {
  children: React.ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutChildren) => {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar: fixed height, never scrolls */}
      <div className="w-64 shrink-0 h-screen overflow-hidden bg-black">
        <AdminNav />
      </div>
      {/* Main content: fills remaining width, scrolls internally */}
      <div className="flex-1 overflow-y-auto px-8 py-10">{children}</div>
    </div>
  );
};

export default AdminLayout;
