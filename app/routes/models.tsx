import { Outlet } from "@remix-run/react";
import { Plus } from "react-feather";
import { NavLink } from "react-router-dom";

export default function Models() {
  return (
    <div className="flex flex-row h-full">
      <div className="w-80 h-screen border-r py-8 px-8 bg-white">
        <div className="flex flex-row items-center justify-between">
          <h4 className="font-medium">Models</h4>
          <button
            className="text-blue-700 bg-blue-100 p-1 rounded-md 
              transition-all hover:bg-blue-200 hover:text-blue-900
              active:scale-90"
          >
            <Plus size={18} />
          </button>
        </div>
        <div className="h-8" />
        <div>
          <NavLink to="/models/event">Event</NavLink>
        </div>
      </div>
      <Outlet />
    </div>
  );
}
