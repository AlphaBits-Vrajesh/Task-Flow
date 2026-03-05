import React from "react";
import {
  Inbox,
  Calendar,
  Star,
  CheckCircle2,
  Plus,
  Settings,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authActions";
import { selectUser } from "../authSlice";
import { projects } from "../constants";

const NavItem = ({ icon, label, count, active = false }) => (
  <div
    className={`flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition-all ${
      active
        ? "bg-[#5048e5]/10 text-[#5048e5]"
        : "text-slate-600 hover:bg-slate-50"
    }`}
  >
    <div className="flex items-center gap-4">
      {icon}
      <span className="text-base font-medium">{label}</span>
    </div>
    {count && (
      <span
        className={`text-sm font-semibold px-2.5 py-1 rounded-full ${
          active ? "bg-[#5048e5] text-white" : "bg-slate-100 text-slate-600"
        }`}
      >
        {count}
      </span>
    )}
  </div>
);

const Sidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector(selectUser);

  const logOutUser = async (e) => {
    e.preventDefault();
    dispatch(logout());
    navigate("/login");
  };

  return (
    <aside className="w-72 bg-white border-r border-slate-200 flex flex-col shrink-0">
      <div
        className="p-8 flex items-center gap-4 cursor-pointer"
        onClick={() => navigate("/dashboard")}
      >
        <div className="w-12 h-12 bg-[#5048e5] rounded-xl flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7 text-white" strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            TaskFlow
          </h1>
          <p className="text-sm text-slate-500 font-medium tracking-wide">
            Professional
          </p>
        </div>
      </div>

      <nav className="flex-1 px-5 space-y-1.5">
        <NavItem icon={<Inbox size={22} />} label="Inbox" count={12} />
        <NavItem icon={<Calendar size={22} />} label="Today" active />
        <NavItem icon={<Star size={22} />} label="Important" />
        <NavItem icon={<CheckCircle2 size={22} />} label="Completed" />

        <div className="mt-10">
          <div className="flex items-center justify-between px-3 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Projects
            </span>
            <Plus
              size={16}
              className="text-slate-400 cursor-pointer hover:text-[#5048e5]"
            />
          </div>
          <div className="space-y-1.5">
            {projects.map((item) => (
              <NavItem
                key={item.id}
                icon={
                  <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                }
                label={item.label}
              />
            ))}
            {/* <NavItem
              icon={<div className="w-3 h-3 rounded-full bg-blue-500"></div>}
              label="Work"
            />
            <NavItem
              icon={<div className="w-3 h-3 rounded-full bg-emerald-500"></div>}
              label="Personal"
            />
            <NavItem
              icon={<div className="w-3 h-3 rounded-full bg-orange-500"></div>}
              label="Side Project"
            /> */}
          </div>
        </div>
      </nav>

      <div className="p-5 border-t border-slate-200">
        <div
          className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-xl cursor-pointer transition-colors group"
          onClick={() => navigate("/profile")}
        >
          <img
            className="w-10 h-10 rounded-full bg-slate-200"
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`}
            alt="avatar"
          />
          <div className="flex-1 min-w-0">
            <p className="text-base font-semibold truncate">{user.name}</p>
            <p className="text-sm text-slate-500 truncate">Pro Plan</p>
          </div>
          <Settings
            size={18}
            className="text-slate-400 group-hover:rotate-90 transition-transform"
          />
        </div>
        <form onSubmit={logOutUser}>
          <button
            type="submit"
            className="mt-3 w-full text-left px-3 text-sm text-red-500 font-medium hover:underline"
          >
            Log out
          </button>
        </form>
      </div>
    </aside>
  );
};

export default Sidebar;
