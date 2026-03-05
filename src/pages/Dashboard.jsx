import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import {
  setTasks,
  addTask,
  deleteTask,
  updateTask,
  selectTasks,
  selectIsLoaded,
} from "../authSlice";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import TaskCard from "../components/TaskCard";
import SectionHeader from "../components/SectionHeader";
import AddTaskModal from "../components/AddTaskModal";
import api from "../api/axios";
import { projects, priorities } from "../constants";

const FilterBtn = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-6 py-2 rounded-full text-base font-semibold transition-colors ${
      active
        ? "bg-primary text-white"
        : "bg-white border border-slate-200 text-slate-600 hover:border-primary"
    }`}
  >
    {label}
  </button>
);

const Dashboard = () => {
  const dispatch = useDispatch();
  const tasks = useSelector(selectTasks);
  const isLoaded = useSelector(selectIsLoaded);

  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // 1. FETCH TASKS (Only if not already loaded)
  useEffect(() => {
    const fetchTasks = async () => {
      if (isLoaded) return; // 🔥 STOP HERE if we already have tasks in Redux

      try {
        setIsLoading(true);
        const res = await api.get("/todos");
        dispatch(setTasks(res.data.data.todos));
      } catch (err) {
        console.error("Fetch error", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTasks();
  }, [isLoaded, dispatch]);

  // 2. ADD TASK
  const handleAddTask = async (formData) => {
    try {
      const res = await api.post("/todos", formData);
      dispatch(addTask(res.data.data.todo)); // Update Redux
    } catch (err) {
      console.error("Add failed", err);
    }
  };

  // 3. UPDATE TASK (Handles the files logic we wrote before)
  const handleUpdateTask = async (formData, id) => {
    try {
      const res = await api.patch(`/todos/${id}`, formData);
      dispatch(updateTask(res.data.data.todo)); // Update Redux
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  // 4. DELETE TASK
  const handleDeleteTask = async (taskId) => {
    try {
      await api.delete(`/todos/${taskId}`);
      dispatch(deleteTask(taskId)); // Update Redux
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  // 5. TOGGLE STATUS
  const toggleTaskStatus = async (id) => {
    try {
      const res = await api.patch(`/todos/${id}/toggle`);
      dispatch(updateTask(res.data.data.todo)); // Update Redux
    } catch (err) {
      console.error("Toggle failed", err);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter = filter === "all" || task.status === filter;
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleSignUrl = async (todoId, projectId) => {
    try {
      const res = await api.get(`/todos/${todoId}/files?publicId=${projectId}`);
      window.open(res.data.data.signedUrl);
    } catch (err) {
      console.error("Add task failed:", err.response?.data || err.message);
    }
  };

  return (
    <div className="flex h-screen bg-[#F5F7FF]">
      <Sidebar projects={projects} />

      <main className="flex-1 flex flex-col overflow-hidden">
        <Header
          onOpenModal={() => setIsModalOpen(true)}
          setSearch={setSearch}
        />

        <div className="px-10 pt-10 pb-2 bg-[#F5F7FF] z-10">
          <SectionHeader title="Today's Tasks" />

          <div className="flex gap-3 mb-6">
            {["all", "pending", "completed"].map((type) => (
              <FilterBtn
                key={type}
                label={type.charAt(0).toUpperCase() + type.slice(1)}
                active={filter === type}
                onClick={() => setFilter(type)}
              />
            ))}
          </div>
        </div>
        <section className="flex-1 overflow-y-auto px-10 pb-10 pt-2">
          <div className="space-y-4">
            {isLoading ? (
              <div className="text-center py-10 text-slate-400 font-medium">
                Loading your tasks...
              </div>
            ) : filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onToggle={toggleTaskStatus}
                  handleSignUrl={handleSignUrl}
                  onEdit={(task) => {
                    setEditingTask(task);
                    setIsModalOpen(true);
                  }}
                  onDelete={handleDeleteTask}
                />
              ))
            ) : (
              <div className="text-center py-10 bg-white rounded-2xl border border-dashed border-slate-200 text-slate-400">
                <p className="font-bold text-lg">No tasks found</p>
                <p className="text-sm">
                  Click "Quick Add" to create your first task!
                </p>
              </div>
            )}

            <button
              onClick={() => {
                setEditingTask(null);
                setIsModalOpen(true);
              }}
              className="w-full border-2 border-dashed border-slate-200 rounded-xl py-5 px-4 flex items-center justify-center gap-2 text-slate-400 font-bold text-lg hover:text-primary hover:border-primary hover:bg-primary/5 transition-all"
            >
              <Plus size={22} />
              Add new task
            </button>
          </div>
        </section>
      </main>

      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
        }}
        onAdd={handleAddTask}
        onUpdate={handleUpdateTask}
        editingTask={editingTask}
        priorities={priorities}
        projects={projects}
      />
    </div>
  );
};

export default Dashboard;
