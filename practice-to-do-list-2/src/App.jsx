import { useState } from "react";
import Navigation from "./components/Navigation";
import TodoList from "./components/TodoList";
import WeatherWidget from "./components/WeatherWidget";
import Sidebar from "./components/Sidebar";
import TaskManager from "./components/TaskManager";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import styles from "./App.module.css";

function App() {
  const [title, setTitle] = useState("TO-DO NOW");
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [currentPage, setCurrentPage] = useState("main"); // 'main', 'login', 'signup'
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState("main");

  const handleTitleEdit = () => {
    setIsEditingTitle(true);
  };

  const handleTitleSave = (newTitle) => {
    setTitle(newTitle);
    setIsEditingTitle(false);
  };

  const handleLogin = (loginData) => {
    console.log("Login attempt:", loginData);
    // Here you would typically make an API call to authenticate
    setIsLoggedIn(true);
    setCurrentPage("main");
  };

  const handleSignUp = (signUpData) => {
    console.log("Sign up attempt:", signUpData);
    // Here you would typically make an API call to create account
    setCurrentPage("login");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage("main");
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const handleMenuSelect = (menuId) => {
    setSelectedMenu(menuId);
    if (menuId === "myTask") {
      setCurrentPage("taskManager");
    } else if (menuId === "profile") {
      setCurrentPage("main");
    }
    // Có thể thêm logic cho các menu khác
  };

  // Render different pages based on currentPage state
  if (currentPage === "login") {
    return (
      <Login
        onSwitchToSignUp={() => setCurrentPage("signup")}
        onLogin={handleLogin}
      />
    );
  }

  if (currentPage === "signup") {
    return (
      <SignUp
        onSwitchToLogin={() => setCurrentPage("login")}
        onSignUp={handleSignUp}
      />
    );
  }

  return (
    <div className={styles.app}>
      <Navigation
        onLoginClick={() => setCurrentPage("login")}
        onSignInClick={() => setCurrentPage("signup")}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        onToggleSidebar={toggleSidebar}
      />
                  <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} onMenuSelect={handleMenuSelect} />
      <WeatherWidget />
      <div className={styles.mainContent}>
        {currentPage === "main" && (
          <>
            <div className={styles.titleSection}>
              <div className={styles.titleLine}></div>
              <div className={styles.titleContainer}>
                {isEditingTitle ? (
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onBlur={() => handleTitleSave(title)}
                    onKeyPress={(e) => e.key === "Enter" && handleTitleSave(title)}
                    className={styles.titleInput}
                    autoFocus
                  />
                ) : (
                  <h1 className={styles.title}>{title}</h1>
                )}
                <button className={styles.editButton} onClick={handleTitleEdit}>
                  ✏️
                </button>
              </div>
              <div className={styles.titleLine}></div>
            </div>
            <TodoList />
          </>
        )}
        
        {currentPage === "taskManager" && <TaskManager />}
      </div>
    </div>
  );
}

export default App;
