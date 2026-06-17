import React from "react";

export const StatsSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="glass-card p-6 rounded-2xl animate-pulse">
          <div className="flex justify-between items-center mb-4">
            <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
            <div className="w-6 h-6 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
          </div>
          <div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded mb-2"></div>
          <div className="h-8 w-16 bg-slate-200 dark:bg-slate-800 rounded"></div>
        </div>
      ))}
    </div>
  );
};

export const TaskCardSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="glass-card p-6 rounded-2xl animate-pulse">
          <div className="flex justify-between items-start mb-4">
            <div className="w-20 h-5 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            <div className="flex gap-2">
              <div className="w-6 h-6 bg-slate-200 dark:bg-slate-800 rounded"></div>
              <div className="w-6 h-6 bg-slate-200 dark:bg-slate-800 rounded"></div>
            </div>
          </div>
          <div className="h-6 w-3/4 bg-slate-200 dark:bg-slate-800 rounded mb-3"></div>
          <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded mb-2"></div>
          <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-800 rounded mb-4"></div>
          <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800/80">
            <div className="w-24 h-4 bg-slate-200 dark:bg-slate-800 rounded"></div>
            <div className="w-16 h-4 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
          </div>
        </div>
      ))}
    </div>
  );
};
