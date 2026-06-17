import React from "react";
import { ToastProvider } from "./contexts/ToastContext";
import { AuthProvider } from "./contexts/AuthContext";
import { RouterProvider, useRouter } from "./contexts/RouterContext";
import { ThemeProvider } from "./contexts/ThemeContext";

import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { ForgotPassword } from "./pages/ForgotPassword";
import { Dashboard } from "./pages/Dashboard";
import { Layout } from "./components/Layout";

function AppContent() {
  const { currentPath } = useRouter();

  switch (currentPath) {
    case "login":
      return <Login />;
    case "register":
      return <Register />;
    case "forgot-password":
      return <ForgotPassword />;
    case "dashboard":
      return (
        <Layout>
          <Dashboard />
        </Layout>
      );
    default:
      return <Login />;
  }
}

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <RouterProvider>
          <ThemeProvider>
            <AppContent />
          </ThemeProvider>
        </RouterProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
