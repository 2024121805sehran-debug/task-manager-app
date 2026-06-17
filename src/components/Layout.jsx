import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { 
  Sun, 
  Moon, 
  LogOut, 
  Layers, 
  AlertTriangle, 
  Database,
  CloudLightning,
  ChevronDown
} from "lucide-react";

export const Layout = ({ children }) => {
  const { currentUser, logout, isDemoMode } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-805 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {/* Demo Mode Notice Banner */}
      {isDemoMode && (
        <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2 text-center text-xs text-amber-600 dark:text-amber-400 font-medium flex items-center justify-center gap-1.5 animate-fade-in">
          <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>Running in <strong>Local Demo Mode</strong> (Firebase credentials not configured). All tasks are stored in LocalStorage.</span>
        </div>
      )}

      {/* Main Header / Navigation */}
      <header className="sticky top-0 z-40 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-violet-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-extrabold text-xl bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-indigo-950 dark:from-white dark:to-indigo-200 tracking-tight">
                ZenTask
              </span>
              <div className="text-[9px] uppercase tracking-widest text-slate-400 font-bold -mt-1 flex items-center gap-0.5">
                {isDemoMode ? (
                  <>
                    <Database className="w-2 h-2 text-amber-500" />
                    <span className="text-amber-500">Local DB</span>
                  </>
                ) : (
                  <>
                    <CloudLightning className="w-2 h-2 text-emerald-500" />
                    <span className="text-emerald-500">Cloud Sync</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Header Navigation */}
          <div className="flex items-center gap-4">
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 rounded-xl transition-all"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Profile Dropdown */}
            {currentUser && (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 p-1.5 pr-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  {/* Avatar Circle */}
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-550 to-violet-500 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                    {currentUser.displayName ? currentUser.displayName.charAt(0).toUpperCase() : currentUser.email.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:inline text-sm font-semibold text-slate-700 dark:text-slate-350 max-w-[120px] truncate">
                    {currentUser.displayName || "User"}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${profileOpen ? "rotate-180" : ""}`} />
                </button>

                {/* Dropdown Menu */}
                {profileOpen && (
                  <>
                    {/* Backdrop cover to close menu */}
                    <div 
                      className="fixed inset-0 z-30" 
                      onClick={() => setProfileOpen(false)}
                    ></div>
                    
                    <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl py-2 z-40 animate-fade-in">
                      <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800/80">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Logged in as</p>
                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate mt-0.5">{currentUser.displayName || "ZenTask User"}</p>
                        <p className="text-xs text-slate-550 dark:text-slate-400 truncate mt-0.5">{currentUser.email}</p>
                      </div>
                      
                      <button
                        onClick={() => {
                          setProfileOpen(false);
                          logout();
                        }}
                        className="w-full text-left px-4 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 flex items-center gap-2 transition-colors mt-1"
                      >
                        <LogOut className="w-4 h-4" />
                        Log Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-200/50 dark:border-slate-800/50 text-center text-xs text-slate-400 dark:text-slate-500">
        <div className="max-w-7xl mx-auto px-4">
          <p>© {new Date().getFullYear()} ZenTask. Designed with professional full-stack standards.</p>
        </div>
      </footer>
    </div>
  );
};
