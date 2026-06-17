import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useTasks } from "../hooks/useTasks";
import { DashboardStats } from "../components/DashboardStats";
import { TaskCard } from "../components/TaskCard";
import { TaskForm } from "../components/TaskForm";
import { StatsSkeleton, TaskCardSkeleton } from "../components/LoadingSkeleton";
import { 
  Plus, 
  Search, 
  RotateCcw, 
  ClipboardList, 
  CalendarDays
} from "lucide-react";

export const Dashboard = () => {
  const { currentUser } = useAuth();
  const { tasks, loading, addTask, updateTask, deleteTask } = useTasks();

  // Search & Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("dueDate-asc");

  // Modal Control States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Time-based Greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  // Modal Actions
  const handleOpenCreateModal = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleCloseModal = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const handleFormSubmit = async (taskData) => {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, taskData);
      } else {
        await addTask(taskData);
      }
      handleCloseModal();
    } catch (error) {
      console.error("Failed to submit task form", error);
    }
  };

  const handleToggleStatus = async (taskId, newStatus) => {
    try {
      await updateTask(taskId, { status: newStatus });
    } catch (error) {
      console.error("Failed to toggle status", error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm("Are you sure you want to delete this task? This cannot be undone.")) {
      try {
        await deleteTask(taskId);
      } catch (error) {
        console.error("Failed to delete task", error);
      }
    }
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setPriorityFilter("all");
    setCategoryFilter("all");
    setSortBy("dueDate-asc");
  };

  // Filter Tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = 
      (task.title || "").toLowerCase().includes(searchTerm.toLowerCase()) || 
      (task.description || "").toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || task.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter;
    const matchesCategory = categoryFilter === "all" || task.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  // Sort Tasks
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    const priorityWeight = { high: 3, medium: 2, low: 1 };

    switch (sortBy) {
      case "dueDate-asc":
        return new Date(a.dueDate || "9999-12-31") - new Date(b.dueDate || "9999-12-31");
      case "dueDate-desc":
        return new Date(b.dueDate || "0001-01-01") - new Date(a.dueDate || "0001-01-01");
      case "priority-desc":
        return priorityWeight[b.priority || "low"] - priorityWeight[a.priority || "low"];
      case "priority-asc":
        return priorityWeight[a.priority || "low"] - priorityWeight[b.priority || "low"];
      default:
        return 0;
    }
  });

  const isFilterActive = 
    searchTerm !== "" || 
    statusFilter !== "all" || 
    priorityFilter !== "all" || 
    categoryFilter !== "all" ||
    sortBy !== "dueDate-asc";

  const categories = ["Work", "Personal", "Shopping", "Health", "Other"];
  const priorities = ["low", "medium", "high"];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Dashboard Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            {getGreeting()},{" "}
            <span className="text-indigo-650 dark:text-indigo-400">
              {currentUser?.displayName || currentUser?.email?.split("@")[0] || "User"}
            </span>
            👋
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5 font-medium">
            <CalendarDays className="w-4 h-4 text-slate-400" />
            {formattedDate}
          </p>
        </div>

        {/* Action button */}
        <button
          onClick={handleOpenCreateModal}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-2xl text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 active:scale-[0.98] transition-all self-start md:self-auto"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
          Create Task
        </button>
      </div>

      {/* Dashboard Stats */}
      {loading ? <StatsSkeleton /> : <DashboardStats tasks={tasks} />}

      {/* Search and Filters Panel */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-4">
        
        {/* Row 1: Search and reset */}
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center">
          {/* Search bar */}
          <div className="relative flex-grow">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search tasks by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Reset Filters */}
          {isFilterActive && (
            <button
              onClick={handleResetFilters}
              className="px-4 py-2.5 text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-rose-200/40 dark:border-rose-500/15"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Filters
            </button>
          )}
        </div>

        {/* Row 2: Dropdowns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-1">
          {/* Filter Status */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
              Status
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          {/* Filter Category */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
              Category
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Filter Priority */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
              Priority
            </label>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="all">All Priorities</option>
              {priorities.map((prio) => (
                <option key={prio} value={prio} className="capitalize">{prio}</option>
              ))}
            </select>
          </div>

          {/* Sorting */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="dueDate-asc">Due Date: Soonest</option>
              <option value="dueDate-desc">Due Date: Latest</option>
              <option value="priority-desc">Priority: High to Low</option>
              <option value="priority-asc">Priority: Low to High</option>
            </select>
          </div>
        </div>
      </div>

      {/* Task List / Board Section */}
      <div>
        {loading ? (
          <TaskCardSkeleton />
        ) : sortedTasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={handleOpenEditModal}
                onDelete={handleDeleteTask}
                onToggleStatus={handleToggleStatus}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="glass-panel text-center py-16 px-4 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 max-w-xl mx-auto flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-650 rounded-2xl flex items-center justify-center">
              <ClipboardList className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">No tasks found</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              {isFilterActive 
                ? "Try adjusting or resetting your search query and filters to find the tasks you are looking for."
                : "Your workspace is clear! Keep organized by creating your very first task right now."}
            </p>
            {!isFilterActive ? (
              <button
                onClick={handleOpenCreateModal}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-550 rounded-xl shadow-md transition-all mt-2"
              >
                Create Task
              </button>
            ) : (
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-850 rounded-xl transition-all mt-2"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* Task Creation / Edit Modal */}
      <TaskForm
        isOpen={isFormOpen}
        onClose={handleCloseModal}
        onSubmit={handleFormSubmit}
        task={editingTask}
      />
    </div>
  );
};
