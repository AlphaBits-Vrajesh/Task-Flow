import React, { useState } from "react";
import {
  User,
  Lock,
  Bell,
  Shield,
  Mail,
  Briefcase,
  Trash2,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ProfileHeader from "../components/profile/ProfileHeader";
import InputGroup from "../components/ui/InputGroup";
import { useSelector } from "react-redux";
import { selectUser } from "../authSlice";

const ProfilePage = ({ projects }) => {
  const [activeTab, setActiveTab] = useState("general");
  const user = useSelector(selectUser);

  return (
    <div className="flex h-screen bg-[#F5F7FF]">
      <Sidebar projects={projects} />

      <main className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <section className="flex-1 overflow-y-auto p-10">
          <ProfileHeader
            name={user.name}
            role="Pro Member"
            title="Product Designer at TaskFlow Inc."
          />

          {/* --- TABS NAVIGATION --- */}
          <div className="flex gap-8 border-b border-slate-200 mb-8 px-2">
            {[
              { id: "general", label: "General", icon: <User size={18} /> },
              { id: "security", label: "Security", icon: <Lock size={18} /> },
              {
                id: "notifications",
                label: "Notifications",
                icon: <Bell size={18} />,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-4 text-sm font-bold transition-all relative ${
                  activeTab === tab.id
                    ? "text-[#5850EC]"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                {tab.icon}
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-[#5850EC] rounded-t-full shadow-[0_-2px_10px_rgba(88,80,236,0.3)]"></div>
                )}
              </button>
            ))}
          </div>

          {/* --- TAB CONTENT --- */}
          <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            {activeTab === "general" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <InputGroup
                  label="Full Name"
                  icon={<User size={18} />}
                  placeholder="Alex Rivers"
                />
                <InputGroup
                  label="Email Address"
                  icon={<Mail size={18} />}
                  placeholder="alex@taskflow.com"
                />
                <InputGroup
                  label="Job Title"
                  icon={<Briefcase size={18} />}
                  placeholder="Product Designer"
                />
                <InputGroup
                  label="Bio"
                  isTextArea
                  className="md:col-span-2"
                  placeholder="Tell us about yourself..."
                />
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-8">
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                    <Shield size={20} className="text-[#5850EC]" /> Change
                    Password
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <InputGroup
                      label="Current Password"
                      type="password"
                      placeholder="••••••••"
                    />
                    <InputGroup
                      label="New Password"
                      type="password"
                      placeholder="••••••••"
                    />
                    <InputGroup
                      label="Confirm Password"
                      type="password"
                      placeholder="••••••••"
                    />
                  </div>
                  <button className="mt-8 px-6 py-2.5 bg-slate-900 text-white font-bold rounded-xl text-sm hover:bg-black transition-colors">
                    Update Password
                  </button>
                </div>

                <div className="p-8 rounded-3xl border-2 border-dashed border-red-100 bg-red-50/30">
                  <h3 className="text-red-600 font-bold mb-2 flex items-center gap-2">
                    <Trash2 size={18} /> Danger Zone
                  </h3>
                  <p className="text-slate-500 text-sm mb-6">
                    Once you delete your account, there is no going back.
                  </p>
                  <button className="px-6 py-2.5 bg-red-100 text-red-600 hover:bg-red-600 hover:text-white font-bold rounded-xl text-sm transition-all">
                    Delete Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProfilePage;
