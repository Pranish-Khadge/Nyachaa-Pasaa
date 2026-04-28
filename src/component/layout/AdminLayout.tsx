import React, { Children, useEffect } from "react";
import AdminNav from "../Navigation/AdminNav";
import { useNavigate } from "react-router-dom";
import AdminHead from "../sections/admin/AdminHead";
import Adminfooter from "../sections/admin/Adminfooter";

interface AdminLayoutChildren {
  children: React.ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutChildren) => {
  const navigate = useNavigate();

  // useEffect(() => {
  //   const username = localStorage.getItem("user_name");
  //   if (username !== "admin") {
  //     navigate("/login");
  //   }
  // }, []);
  return (
    <div className="flex flex-col">
      <div className="header flex-2">
        <AdminHead />
      </div>
      <div className="main-body flex-8 flex ">
        <div className="flex-2 min-h-170  bg-black">
          <AdminNav />
        </div>
        <div className="flex-10 px-8 py-10 ">{children}</div>
      </div>

      <div className="footer flex-2">
        <Adminfooter />
      </div>
    </div>
  );
};

export default AdminLayout;
