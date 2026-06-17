import React from "react";
import { ListTodo, CheckCircle2, Clock, BarChart3, AlertCircle, Sparkles } from "lucide-react";

export const DashboardStats = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "completed").length;
  const pending = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Overdue calculation
  const overdue = tasks.filter((t) => {
    if (t.status === "completed" || !t.dueDate) return false;
    const today = new Date();
    today.setHours(0,0,0,0);
    const due = new Date(t.dueDate);
    due.setHours(0,0,0,0);
    return due < today;
  }).length;

  const statCards = [
    {
      title: "Total Tasks",
      value: total,
      icon: ListTodo,
      color: "text-blue-500",
      bg: "bg-blue-50/60 dark:bg-blue-500/10",
      border: "border-blue-500/20 dark:border-blue-500/10",
      desc: "All registered items"
    },
    {
      title: "Completed Tasks",
      value: completed,
      icon: CheckCircle2,
      color: "text-emerald-500",
      bg: "bg-emerald-50/60 dark:bg-emerald-500/10",
      border: "border-emerald-500/20 dark:border-emerald-500/10",
      desc: `${completionRate}% completion rate`
    },
    {
      title: "Pending Tasks",
      value: pending,
      icon: Clock,
      color: "text-amber-500",
      bg: "bg-amber-50/60 dark:bg-amber-500/10",
      border: "border-amber-500/20 dark:border-amber-500/10",
      desc: "Awaiting execution"
    },
    {
      title: "Overdue Tasks",
      value: overdue,
      icon: AlertCircle,
      color: overdue > 0 ? "text-rose-500 animate-pulse" : "text-slate-400",
      bg: overdue > 0 ? "bg-rose-50/60 dark:bg-rose-500/10" : "bg-slate-50/60 dark:bg-slate-800/10",
      border: overdue > 0 ? "border-rose-500/20 dark:border-rose-500/10" : "border-slate-200/20 dark:border-slate-850",
      desc: overdue > 0 ? "Requires immediate attention" : "No overdue items"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div 
              key={i} 
              className={`glass-card p-6 rounded-2xl flex items-start gap-4 border ${stat.border}`}
            >
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="flex-grow">
                <p className="text-sm font-medium text-slate-505 dark:text-slate-400">
                  {stat.title}
                </p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                  {stat.value}
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 flex items-center gap-1">
                  {stat.title === "Completed Tasks" && total > 0 && <Sparkles className="w-3 h-3 text-amber-500" />}
                  {stat.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mini Progress Bar */}
      <div className="glass-panel p-5 rounded-2xl">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <BarChart3 className="w-4 h-4 text-indigo-500" />
            Productivity Level
          </span>
          <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{completionRate}%</span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
          <div 
            className="bg-gradient-to-r from-indigo-500 to-emerald-500 h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};
