import { Fish, House, PiggyBank, Users, Menu, X } from "lucide-react";
import React, { useState, type ReactElement } from "react";
import { NavLink } from "react-router-dom";
import { logo } from "../../img";

type NavItem = {
  id: number;
  name: string;
  path: string;
  icon: ReactElement;
};

const navItems: NavItem[] = [
  { id: 1, name: "Home", path: "/", icon: <House /> },
  { id: 2, name: "Fishing", path: "/fishing", icon: <Fish /> },
  { id: 3, name: "Community", path: "/community", icon: <Users /> },
  { id: 4, name: "Profile", path: "/profile", icon: <PiggyBank /> },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full">
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <div className="logo flex items-center">
          <img src={logo} alt="Logo" className="w-42 h-42 object-contain" />
        </div>

        {/* Hamburger (mobile only) */}
        <button
          className="md:hidden text-blue-600"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Nav links */}
        <nav
          className={`flex-col md:flex md:flex-row md:items-center gap-6 absolute md:static top-16 left-0 md:w-auto md:bg-transparent shadow-md md:shadow-none transition-all duration-300 ${
            open
              ? "flex bg-gray-800/80 rounded-r-2xl py-8 justify-center w-[30%]"
              : "hidden w-full "
          }`}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              onClick={() => setOpen(false)} // close on mobile after click
              className={({ isActive }) =>
                `rounded-md px-4 py-2 text-center  ${
                  isActive
                    ? "text-white font-bold "
                    : "text-blue-300/60 hover:underline hover:text-gray-300"
                }`
              }
            >
              <div className="nav-items flex items-center md:flex-col gap-2">
                {item.icon}
                <span className="text-">{item.name}</span>
              </div>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
