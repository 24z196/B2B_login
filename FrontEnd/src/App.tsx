import { useState } from "react";
import { UserLogin } from "./components/UserLogin";
import { AdminLogin } from "./components/AdminLogin";
import { AdminDashboard } from "./components/AdminDashboard";

type Screen = "user-login" | "admin-login" | "admin-dashboard";

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState("user-login" as Screen);

  const handleNavigateToAdminLogin = () => {
    setCurrentScreen("admin-login");
  };

  const handleNavigateToUserLogin = () => {
    setCurrentScreen("user-login");
  };

  const handleAdminLoginSuccess = () => {
    setCurrentScreen("admin-dashboard");
  };

  const handleLogout = () => {
    setCurrentScreen("user-login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentScreen === "user-login" && (
        <UserLogin
          onNavigateToAdminLogin={handleNavigateToAdminLogin}
        />
      )}
      {currentScreen === "admin-login" && (
        <AdminLogin
          onNavigateToUserLogin={handleNavigateToUserLogin}
          onLoginSuccess={handleAdminLoginSuccess}
        />
      )}
      {currentScreen === "admin-dashboard" && (
        <AdminDashboard onLogout={handleLogout} />
      )}
    </div>
  );
}