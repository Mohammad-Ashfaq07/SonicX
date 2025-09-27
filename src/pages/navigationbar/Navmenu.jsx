import React from "react";
import { NavLink } from "react-router-dom";
import { Home, Search, Heart, Info } from "lucide-react";

const Navmenu = () => {
  return (
    <aside className="h-screen w-[100px] fixed left-0 top-0">
      <nav className="h-full flex flex-col bg-gray-900 border-r shadow-sm">
        {/* Logo */}
        <div className="p-4 flex items-center justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4520/4520663.png"
            alt="logo"
            className="w-20 h-11 bg-cyan-400 rounded-2xl"
          />
        </div>

        {/* Menu icons */}
        <ul className="flex-1 flex flex-col gap-4 mt-6 items-center">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `w-full p-3 flex items-center rounded-2xl ${
                  isActive ? "bg-cyan-400 text-white" : "bg-gray-200 hover:bg-cyan-400"
                }`
              }
            >
              <Home size={24} />
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/search"
              className={({ isActive }) =>
                `w-full p-3 flex items-center rounded-2xl ${
                  isActive ? "bg-cyan-400 text-white" : "bg-gray-200 hover:bg-cyan-400"
                }`
              }
            >
              <Search size={24} />
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `w-full p-3 flex items-center rounded-2xl ${
                  isActive ? "bg-cyan-400 text-white" : "bg-gray-200 hover:bg-cyan-400"
                }`
              }
            >
              <Heart size={24} />
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `w-full p-3 flex items-center justify-center rounded-2xl ${
                  isActive ? "bg-cyan-400 text-white" : "bg-gray-200 hover:bg-cyan-400"
                }`
              }
            >
              <Info size={24} />
            </NavLink>
          </li>
        </ul>

        {/* Footer user info */}
        <div className="border-t flex items-center justify-center p-2 bg-cyan-400">
          <h4 className="font-extrabold">SonicX</h4>
        </div>
      </nav>
    </aside>
  );
};

export default Navmenu;
