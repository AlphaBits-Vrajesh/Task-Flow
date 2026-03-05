import React, { useState, useRef, useEffect } from "react";
import {
  Check,
  Calendar,
  MoreVertical,
  Paperclip,
  FileText,
  Image as ImageIcon,
  ExternalLink,
  File,
} from "lucide-react";

const TaskCard = ({ task, onToggle, onEdit, onDelete, handleSignUrl }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Helper to get Icon based on extension
  const getFileIcon = (filename) => {
    const ext = filename.format;
    if (["jpg", "jpeg", "png", "webp"].includes(ext))
      return <ImageIcon size={14} />;
    if (ext === "pdf") return <FileText size={14} />;
    return <File size={14} />;
  };

  const formatDeadline = (dateStr) => {
    if (!dateStr) return "No deadline";
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return "No deadline";
    const now = new Date();
    const timeOptions = { hour: "2-digit", minute: "2-digit" };
    if (date.toDateString() === now.toDateString())
      return `Today, ${date.toLocaleTimeString([], timeOptions)}`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const handleUrl = (publicId) => {
    console.log(task._id,publicId)
    handleSignUrl(task._id,publicId);
  };

  return (
    <div
      className={`bg-white rounded-xl border border-slate-200 p-6 flex items-start gap-5 hover:shadow-lg transition-shadow group ${task.status === "completed" ? "opacity-60 bg-slate-50/50" : ""}`}
    >
      {/* Checkbox section - remain exactly as your code */}
      <div className="pt-1">
        <div
          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all ${task.status === "completed" ? "bg-primary border-primary" : "border-slate-300 hover:border-primary"}`}
          onClick={() => onToggle(task._id)}
        >
          {task.status === "completed" && (
            <Check size={16} className="text-white" strokeWidth={3} />
          )}
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-4 mb-2">
          <h3
            className={`text-xl font-bold truncate ${task.status === "completed" ? "line-through text-slate-400" : "text-slate-900"}`}
          >
            {task.title}
          </h3>
          {task.priority && (
            <span
              className={`px-3 py-1 rounded text-xs font-bold uppercase shrink-0 ${task.priority === "high" ? "bg-red-100 text-red-600" : task.priority === "medium" ? "bg-yellow-100 text-yellow-600" : "bg-blue-100 text-blue-600"}`}
            >
              {task.priority} Priority
            </span>
          )}
        </div>
        <p className="text-base text-slate-500 mb-4 leading-relaxed">
          {task.description}
        </p>

        {/* ATTACHMENTS LIST */}
        {task.files && task.files.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {task.files.map((file, index) => (
              <a
                key={index}
                onClick={() => handleUrl(file.public_id)}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-xs font-bold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-100 transition-all"
              >
                {getFileIcon(file)}
                <span>Attachment {index + 1}</span>
                <ExternalLink size={10} />
              </a>
            ))}
          </div>
        )}

        <div className="flex items-center gap-6">
          <div
            className={`flex items-center gap-2 ${new Date(task.dueDate) < new Date() && task.status !== "completed" ? "text-red-500" : "text-slate-400"}`}
          >
            <Calendar size={18} />
            <span className="text-sm font-medium">
              {formatDeadline(task.dueDate)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <div
              className={`w-2.5 h-2.5 rounded-full ${task.project === "work" ? "bg-blue-500" : task.project === "personal" ? "bg-emerald-500" : "bg-orange-500"}`}
            ></div>
            <span className="text-sm font-medium capitalize">
              {task.project}
            </span>
          </div>
        </div>
      </div>

      {/* Menu section - remain exactly as your code */}
      <div className="relative" ref={menuRef}>
        <button
          className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <MoreVertical size={20} />
        </button>
        {menuOpen && (
          <div className="absolute right-0 mt-2 w-36 bg-white border border-slate-200 rounded-lg shadow-lg z-50 overflow-hidden">
            <button
              onClick={() => {
                onEdit(task);
                setMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-sm hover:bg-slate-100"
            >
              Edit
            </button>
            <button
              onClick={() => {
                onDelete(task._id);
                setMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default TaskCard;
