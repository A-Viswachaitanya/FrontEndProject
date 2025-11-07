import { useState } from "react";
import { LoginPage } from "./components/LoginPage";
import { StudentDashboard } from "./components/StudentDashboard";
import { TeacherDashboard } from "./components/TeacherDashboard";
import { ToastProvider } from "./components/custom/Toast";

export default function App() {
  const [userType, setUserType] = useState(null);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  const handleLogin = (type, email) => {
    setUserType(type);
    setUserEmail(email);
    // Extract name from email (simplified)
    const name = email.split("@")[0];
    setUserName(name.charAt(0).toUpperCase() + name.slice(1));
  };

  const handleLogout = () => {
    setUserType(null);
    setUserName("");
    setUserEmail("");
  };

  return (
    <ToastProvider>
      {userType === "student" && (
        <StudentDashboard userName={userName} userEmail={userEmail} onLogout={handleLogout} />
      )}
      {userType === "educator" && (
        <TeacherDashboard userName={userName} onLogout={handleLogout} />
      )}
      {!userType && <LoginPage onLogin={handleLogin} />}
    </ToastProvider>
  );
}
