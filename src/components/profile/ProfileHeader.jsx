import React from "react";
import { Camera, CheckCircle, Flame, Award } from "lucide-react";

const Stat = ({ icon, label }) => (
  <div className="flex items-center gap-2">
    {icon}
    <span className="text-xs font-bold text-slate-600">{label}</span>
  </div>
);

const ProfileHeader = ({ name, role, title }) => {
  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm mb-8">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="relative">
          <img
            className="w-32 h-32 rounded-full border-4 border-indigo-50 shadow-inner object-cover"
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`}
            alt="Profile"
          />
          <button className="absolute bottom-1 right-1 bg-[#5850EC] text-white p-2 rounded-full border-4 border-white hover:scale-110 transition-transform shadow-lg">
            <Camera size={16} />
          </button>
        </div>

        <div className="text-center md:text-left flex-1">
          <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
            <h1 className="text-3xl font-black text-slate-900">{name}</h1>
            <span className="bg-indigo-100 text-[#5850EC] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full w-fit mx-auto md:mx-0">
              {role}
            </span>
          </div>
          <p className="text-slate-500 font-medium mb-4">{title}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-6">
            <Stat
              icon={<CheckCircle size={14} className="text-emerald-500" />}
              label="128 Tasks Done"
            />
            <Stat
              icon={<Flame size={14} className="text-orange-500" />}
              label="12 Day Streak"
            />
            <Stat
              icon={<Award size={14} className="text-indigo-500" />}
              label="Level 4"
            />
          </div>
        </div>

        <button className="px-6 py-3 bg-[#5850EC] text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-[#4338CA] transition-all whitespace-nowrap">
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default ProfileHeader;
