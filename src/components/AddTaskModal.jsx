import React, { useState, useEffect, useRef } from "react";
import {
  X,
  Paperclip,
  FileText,
  Image as ImageIcon,
  File,
  Trash2,
} from "lucide-react";
import { projects, priorities } from "../constants";

const AddTaskModal = ({ isOpen, onClose, onAdd, onUpdate, editingTask }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
    project: "work",
    deadline: "",
  });

  const [selectedFiles, setSelectedFiles] = useState([]); // New local files
  const [existingFiles, setExistingFiles] = useState([]); // Files already on Cloudinary
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (editingTask && isOpen) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description || "",
        priority: editingTask.priority,
        project: editingTask.project,
        deadline: editingTask.dueDate ? editingTask.dueDate.slice(0, 16) : "",
      });
      setExistingFiles(editingTask.files || []); // Load files from database
      setSelectedFiles([]); // Reset new selections
    } else {
      setFormData({
        title: "",
        description: "",
        priority: "medium",
        project: "work",
        deadline: "",
      });
      setExistingFiles([]);
      setSelectedFiles([]);
    }
  }, [editingTask, isOpen]);

  if (!isOpen) return null;

  const getMinDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  };

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);
    setSelectedFiles((prev) => [...prev, ...newFiles]);
    e.target.value = null; // Reset input
  };

  const removeNewFile = (indexToRemove) => {
    setSelectedFiles((prev) =>
      prev.filter((_, index) => index !== indexToRemove),
    );
  };

  const removeExistingFile = (publicId) => {
    setExistingFiles((prev) => prev.filter((f) => f.public_id !== publicId));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("priority", formData.priority);
    data.append("project", formData.project);
    data.append("dueDate", formData.deadline);

    // 🔥 Send list of existing files to keep.
    // Backend will delete any files NOT in this list.
    data.append("existingFiles", JSON.stringify(existingFiles));

    // Append new files
    selectedFiles.forEach((file) => {
      data.append("files", file);
    });

    if (editingTask) {
      onUpdate(data, editingTask._id);
    } else {
      onAdd(data);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <h3 className="text-xl font-bold text-slate-900">
            {editingTask ? "Update Task" : "Create New Task"}
          </h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full text-slate-400"
          >
            <X size={20} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-5 max-h-[80vh] overflow-y-auto"
        >
          {/* Title */}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Task Title
            </label>
            <input
              required
              type="text"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary transition-colors"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Description
            </label>
            <textarea
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none resize-none h-24 focus:border-primary transition-colors"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </div>

          {/* Priority & Project */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Priority
              </label>
              <select
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                value={formData.priority}
                onChange={(e) =>
                  setFormData({ ...formData, priority: e.target.value })
                }
              >
                {priorities.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Project
              </label>
              <select
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                value={formData.project}
                onChange={(e) =>
                  setFormData({ ...formData, project: e.target.value })
                }
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Deadline */}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Deadline
            </label>
            <input
              required
              type="datetime-local"
              min={getMinDateTime()}
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-primary"
              value={formData.deadline}
              onChange={(e) =>
                setFormData({ ...formData, deadline: e.target.value })
              }
            />
          </div>

          {/* --- ATTACHMENTS SECTION --- */}
          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-700">
              Attachments
            </label>

            {/* 1. Existing Files List */}
            {existingFiles.length > 0 && (
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  On Cloud
                </p>
                <div className="flex flex-wrap gap-2">
                  {existingFiles.map((file, idx) => (
                    <div
                      key={file.public_id}
                      className="flex items-center gap-2 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg"
                    >
                      <FileText size={14} className="text-slate-500" />
                      <span className="text-xs font-medium text-slate-600">
                        File {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeExistingFile(file.public_id)}
                        className="text-red-400 hover:text-red-600 p-0.5 rounded-md hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. File Upload Trigger */}
            <div
              onClick={() => fileInputRef.current.click()}
              className="w-full border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-indigo-50 hover:border-indigo-200 transition-all group"
            >
              <input
                type="file"
                multiple
                className="hidden"
                ref={fileInputRef}
                onChange={handleFileChange}
              />
              <Paperclip
                className="text-slate-400 group-hover:text-primary"
                size={24}
              />
              <span className="text-sm text-slate-500 font-medium">
                Click to add new files (Images, PDF)
              </span>
            </div>

            {/* 3. New Selected Files Chips */}
            {selectedFiles.length > 0 && (
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest">
                  New Selections
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedFiles.map((file, i) => (
                    <div
                      key={`${file.name}-${i}`}
                      className="flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-lg text-primary"
                    >
                      <ImageIcon size={14} />
                      <span className="text-xs font-medium truncate max-w-30">
                        {file.name}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeNewFile(i);
                        }}
                        className="hover:bg-indigo-200 rounded-full p-0.5"
                      >
                        <X size={14} strokeWidth={3} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="pt-6 flex items-center justify-end gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 font-bold text-slate-500 hover:text-slate-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-8 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-[#4338CA] transition-all active:scale-95"
            >
              {editingTask ? "Update Task" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTaskModal;
