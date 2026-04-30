import { Fish } from "lucide-react";
import React, { type ReactElement } from "react";
import { CiDeliveryTruck } from "react-icons/ci";
import { FaUser } from "react-icons/fa";
import { IoIosSettings } from "react-icons/io";
import { MdDashboard } from "react-icons/md";
import { NavLink } from "react-router-dom";

type NavItem = {
  id: number;
  name: string;
  path: string;
  icon: ReactElement;
};

const navItems: NavItem[] = [
  {
    id: 1,
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: <MdDashboard size={30} />,
  },
  { id: 2, name: "Fish", path: "/admin/fish", icon: <Fish size={30} /> },
  { id: 3, name: "User", path: "/admin/user", icon: <FaUser size={30} /> },
  {
    id: 4,
    name: "Orders",
    path: "/admin/order",
    icon: <CiDeliveryTruck size={30} />,
  },
  {
    id: 5,
    name: "Settings",
    path: "/admin/setting",
    icon: <IoIosSettings size={30} />,
  },
];
export default function AdminNav() {
  return (
    <div>
      <div className="bg-black flex justify-between top-0 right-0 p-10 ">
        <div>
          <h1 className="font-extrabold text-lg">Nyacha Pasaa</h1>
        </div>
      </div>
      <div className="sidebar-content  flex flex-col gap-5 w-full  ">
        {navItems.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) =>
              `rounded-md ${
                isActive ? "bg-blue-500 text-white" : "text-gray-700"
              }`
            }
          >
            <div className="flex items-center gap-5 w-full p-5 hover:border ">
              {item.icon}
              {item.name}
            </div>
          </NavLink>
        ))}
      </div>
    </div>
  );
}
