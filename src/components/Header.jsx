import React from "react";
import { Search, Plus, Bell, ListTodo } from "lucide-react";
import { useSelector } from "react-redux";
import { selectTaskCount } from "../authSlice";

const Header = ({ onOpenModal, setSearch, totalTasks = 0 }) => {
  const taskCount = useSelector(selectTaskCount);
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-10 flex items-center justify-between shrink-0">
      {/* 1. SEARCH SECTION */}
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors"
            size={20}
          />
          <input
            type="text"
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks, projects..."
            className="w-full bg-slate-100 border-none rounded-full py-3 pl-12 pr-20 text-base focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400 transition-all"
          />
        </div>
      </div>

      {/* 2. TOTAL TASKS FIELD (The New Addition) */}
      <div className="flex items-center gap-3 px-6 py-2 bg-indigo-50/50 border border-indigo-100 rounded-2xl mx-8 animate-in fade-in zoom-in duration-500">
        <div className="p-1.5 bg-white rounded-lg shadow-sm border border-indigo-50">
          <ListTodo size={18} className="text-primary" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
            Task Load
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-black text-slate-900 leading-none">
              {taskCount}
            </span>
            <span className="text-xs font-bold text-slate-500">Total</span>
          </div>
        </div>
      </div>

      {/* 3. ACTIONS SECTION */}
      <div className="flex items-center gap-5">
        <button
          onClick={onOpenModal}
          className="bg-primary text-white rounded-full px-6 py-2.5 text-base font-bold flex items-center gap-2 hover:bg-[#4338CA] transition-all shadow-lg shadow-primary/20 active:scale-95"
        >
          <Plus size={20} />
          Quick Add
        </button>

        <div className="relative p-2.5 text-slate-500 hover:bg-slate-100 rounded-full cursor-pointer transition-colors group">
          <Bell
            size={22}
            className="group-hover:rotate-12 transition-transform"
          />
          <div className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></div>
        </div>
      </div>
    </header>
  );
};

export default Header;
