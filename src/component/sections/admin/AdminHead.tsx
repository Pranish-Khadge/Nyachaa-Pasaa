import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function AdminHead() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("user_name");
    navigate("/login");
  };
  return (
    <div>
      <div className="bg-black flex justify-between top-0 right-0 p-10 w-full">
        <div>
          <h1 className="title flex">Nyacha Pasaa</h1>
        </div>
        <div>
          <button className="btn" onClick={handleLogout}>
            logout
          </button>
        </div>
      </div>
    </div>
  );
}
