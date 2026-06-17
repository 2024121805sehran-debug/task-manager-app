import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const RouterContext = createContext(null);

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error("useRouter must be used within a RouterProvider");
  }
  return context;
};

export const RouterProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [currentPath, setCurrentPath] = useState(() => {
    const hash = window.location.hash.replace("#/", "");
    return hash || "login";
  });

  const navigate = (path) => {
    window.location.hash = `#/${path}`;
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#/", "");
      const newPath = hash || "login";
      setCurrentPath(newPath);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Route guarding/protection
  useEffect(() => {
    const authPages = ["login", "register", "forgot-password"];
    const isAuthPage = authPages.includes(currentPath);

    if (currentUser) {
      // If user is logged in, they shouldn't access login/register/forgot-password
      if (isAuthPage) {
        navigate("dashboard");
      }
    } else {
      // If user is not logged in, they can only access auth pages
      if (!isAuthPage) {
        navigate("login");
      }
    }
  }, [currentUser, currentPath]);

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};
