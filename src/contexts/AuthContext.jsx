import React, { createContext, useContext, useState, useEffect } from "react";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail,
  onAuthStateChanged,
  updateProfile
} from "firebase/auth";
import { auth, isDemoMode } from "../firebase";
import { useToast } from "./ToastContext";

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  // Helper to load/save users in Local Storage (Demo Mode)
  const getDemoUsers = () => {
    try {
      const users = localStorage.getItem("zentask_demo_users");
      return users ? JSON.parse(users) : [];
    } catch {
      return [];
    }
  };

  const saveDemoUsers = (users) => {
    localStorage.setItem("zentask_demo_users", JSON.stringify(users));
  };

  useEffect(() => {
    if (isDemoMode) {
      // Simulate onAuthStateChanged with LocalStorage session
      const savedSession = localStorage.getItem("zentask_demo_session");
      if (savedSession) {
        try {
          setCurrentUser(JSON.parse(savedSession));
        } catch {
          setCurrentUser(null);
        }
      }
      setLoading(false);
    } else {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        setCurrentUser(user);
        setLoading(false);
      });
      return unsubscribe;
    }
  }, []);

  const signup = async (email, password, displayName) => {
    if (isDemoMode) {
      // Demo Mode Sign Up
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const users = getDemoUsers();
          if (users.find((u) => u.email === email)) {
            reject(new Error("Email already in use. Please log in instead."));
            return;
          }
          const newUser = {
            uid: "demo_user_" + Math.random().toString(36).substr(2, 9),
            email,
            displayName: displayName || email.split("@")[0],
          };
          users.push({ ...newUser, password }); // In real app, never store plain text password
          saveDemoUsers(users);
          localStorage.setItem("zentask_demo_session", JSON.stringify(newUser));
          setCurrentUser(newUser);
          showToast("Registered successfully (Demo Mode)!", "success");
          resolve(newUser);
        }, 800);
      });
    } else {
      // Firebase Sign Up
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName });
      // Force update user in state to include displayName
      setCurrentUser({ ...userCredential.user });
      showToast("Registered successfully!", "success");
      return userCredential.user;
    }
  };

  const login = async (email, password) => {
    if (isDemoMode) {
      // Demo Mode Login
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const users = getDemoUsers();
          const user = users.find((u) => u.email === email && u.password === password);
          if (!user) {
            reject(new Error("Invalid email or password."));
            return;
          }
          const userSession = { uid: user.uid, email: user.email, displayName: user.displayName };
          localStorage.setItem("zentask_demo_session", JSON.stringify(userSession));
          setCurrentUser(userSession);
          showToast("Welcome back!", "success");
          resolve(userSession);
        }, 800);
      });
    } else {
      // Firebase Login
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      setCurrentUser(userCredential.user);
      showToast("Welcome back!", "success");
      return userCredential.user;
    }
  };

  const logout = async () => {
    if (isDemoMode) {
      localStorage.removeItem("zentask_demo_session");
      setCurrentUser(null);
      showToast("Logged out successfully.", "info");
      return Promise.resolve();
    } else {
      await signOut(auth);
      showToast("Logged out successfully.", "info");
    }
  };

  const resetPassword = async (email) => {
    if (isDemoMode) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const users = getDemoUsers();
          const user = users.find((u) => u.email === email);
          if (!user) {
            reject(new Error("Email address not found."));
            return;
          }
          showToast("Password reset email sent (simulated)!", "info");
          resolve();
        }, 800);
      });
    } else {
      await sendPasswordResetEmail(auth, email);
      showToast("Password reset email sent!", "info");
    }
  };

  const value = {
    currentUser,
    signup,
    login,
    logout,
    resetPassword,
    isDemoMode,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
