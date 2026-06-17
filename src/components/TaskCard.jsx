import React from "react";
import { 
  Briefcase, 
  User, 
  ShoppingCart, 
  Heart, 
  Folder, 
  Calendar, 
  Edit3, 
  Trash2, 
  Check 
} from "lucide-react";

export const TaskCard = ({ task, onEdit, onDelete, onToggleStatus }) => {
  const { title, description, dueDate, priority, category, status } = task;

  const isCompleted = status === "completed";

  // Category Configuration
  const getCategoryConfig = (cat) => {
    switch (cat) {
      case "Work":
        return { icon: Briefcase, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-500/10" };
      case "Personal":
        return { icon: User, color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-500/10" };
      case "Shopping":
        return { icon: ShoppingCart, color: "text-pink-500", bg: "bg-pink-50 dark:bg-pink-500/10" };
      case "Health":
        return { icon: Heart, color: "text-rose-500", bg: "bg-rose-50 dark:bg-rose-500/10" };
      default:
        return { icon: Folder, color: "text-slate-500", bg: "bg-slate-100 dark:bg-slate-850" };
    }
  };

  const catConfig = getCategoryConfig(category);
  const CategoryIcon = catConfig.icon;

  // Priority Configuration
  const getPriorityConfig = (prio) => {
    switch (prio) {
      case "high":
        return "bg-rose-50 text-rose-600 border border-rose-200/50 dark:bg-rose-500/15 dark:text-rose-450 dark:border-rose-500/25";
      case "medium":
        return "bg-amber-50 text-amber-600 border border-amber-200/50 dark:bg-amber-500/15 dark:text-amber-450 dark:border-amber-500/25";
      default:
        return "bg-emerald-50 text-emerald-600 border border-emerald-200/50 dark:bg-emerald-500/15 dark:text-emerald-450 dark:border-emerald-500/25";
    }
  };

  // Due Date Checks
  const getDueDateStatus = (dateStr) => {
    if (!dateStr) return { text: "No due date", color: "text-slate-400" };
    
    const today = new Date();
    today.setHours(0,0,0,0);
    const due = new Date(dateStr);
    due.setHours(0,0,0,0);

    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (isCompleted) {
      return { text: `Due: ${dateStr}`, color: "text-slate-400 line-through" };
    }

    if (diffDays < 0) {
      return { text: `Overdue (${Math.abs(diffDays)}d)`, color: "text-rose-500 font-semibold" };
    } else if (diffDays === 0) {
      return { text: "Due Today", color: "text-amber-500 font-semibold" };
    } else if (diffDays === 1) {
      return { text: "Due Tomorrow", color: "text-indigo-500" };
    } else {
      return { text: `Due: ${dateStr}`, color: "text-slate-500 dark:text-slate-400" };
    }
  };

  const dateInfo = getDueDateStatus(dueDate);

  return (
    <div 
      className={`glass-card p-6 rounded-2xl flex flex-col justify-between relative transition-all duration-300 ${
        isCompleted 
          ? "opacity-65 border-slate-200/30 dark:border-slate-800/30 bg-slate-50/20 dark:bg-slate-900/10" 
          : "hover:-translate-y-1 hover:shadow-md"
      }`}
    >
      {/* Card Header */}
      <div className="flex justify-between items-start mb-4">
        {/* Category Badge */}
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${catConfig.bg} ${catConfig.color}`}>
          <CategoryIcon className="w-3.5 h-3.5" />
          {category}
        </span>

        {/* Action Buttons */}
        <div className="flex items-center gap-1 bg-slate-100/50 dark:bg-slate-800/30 p-1 rounded-xl">
          <button 
            onClick={() => onEdit(task)}
            className="p-1.5 text-slate-500 hover:text-indigo-500 hover:bg-white dark:hover:bg-slate-700/60 rounded-lg transition-all"
            title="Edit Task"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button 
            onClick={() => onDelete(task.id)}
            className="p-1.5 text-slate-500 hover:text-rose-500 hover:bg-white dark:hover:bg-slate-700/60 rounded-lg transition-all"
            title="Delete Task"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Task Content */}
      <div className="flex items-start gap-3 flex-grow mb-5">
        {/* Custom Circular Checkbox */}
        <button
          onClick={() => onToggleStatus(task.id, isCompleted ? "pending" : "completed")}
          className={`group flex-shrink-0 w-6 h-6 mt-1 rounded-full border-2 flex items-center justify-center transition-all ${
            isCompleted
              ? "bg-indigo-600 border-indigo-600 text-white"
              : "border-slate-350 dark:border-slate-600 hover:border-indigo-500 dark:hover:border-indigo-400 bg-transparent"
          }`}
          title={isCompleted ? "Mark Pending" : "Mark Completed"}
        >
          <Check className={`w-3.5 h-3.5 stroke-[3] transition-transform duration-200 ${
            isCompleted ? "scale-100" : "scale-0 group-hover:scale-75 group-hover:text-indigo-500 dark:group-hover:text-indigo-400"
          }`} />
        </button>

        {/* Title & Description */}
        <div className="flex-grow">
          <h3 
            className={`font-semibold text-base text-slate-850 dark:text-slate-100 leading-snug break-words ${
              isCompleted ? "line-through text-slate-400 dark:text-slate-500 font-medium" : ""
            }`}
          >
            {title}
          </h3>
          {description && (
            <p 
              className={`text-sm text-slate-500 dark:text-slate-400 mt-1.5 break-words line-clamp-3 ${
                isCompleted ? "text-slate-400/80 dark:text-slate-500/80" : ""
              }`}
            >
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800/80 mt-auto">
        {/* Due Date Indicator */}
        <div className="flex items-center gap-1.5 text-xs">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          <span className={dateInfo.color}>{dateInfo.text}</span>
        </div>

        {/* Priority Badge */}
        <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${getPriorityConfig(priority)}`}>
          {priority}
        </span>
      </div>
    </div>
  );
};
