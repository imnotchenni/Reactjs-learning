import { useState } from "react";
import styles from "./Sidebar.module.css";

const Sidebar = ({ isOpen, onClose, onMenuSelect }) => {
  const [activeMenu, setActiveMenu] = useState("profile");

  const menuItems = [
    { id: "profile", label: "Profile", icon: "👤" },
    { id: "myTask", label: "My Task", icon: "📋" },
    { id: "taskCategories", label: "Task Categories", icon: "📁" },
    { id: "setting", label: "Setting", icon: "⚙️" },
    { id: "helps", label: "Helps", icon: "❓" },
  ];

  const handleMenuClick = (menuId) => {
    setActiveMenu(menuId);
    onMenuSelect(menuId);
    onClose(); // Đóng sidebar sau khi chọn menu
  };

  return (
    <>
      {/* Overlay để đóng sidebar khi click bên ngoài */}
      {isOpen && <div className={styles.overlay} onClick={onClose} />}

      {/* Sidebar */}
      <div className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.sidebarTitle}>Menu</h2>
          <button className={styles.closeButton} onClick={onClose}>
            ✕
          </button>
        </div>

        <nav className={styles.sidebarNav}>
          {menuItems.map((item) => (
            <div
              key={item.id}
              className={`${styles.menuItem} ${
                activeMenu === item.id ? styles.active : ""
              }`}
              onClick={() => handleMenuClick(item.id)}
            >
              <span className={styles.menuIcon}>{item.icon}</span>
              <span className={styles.menuLabel}>{item.label}</span>
            </div>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userInfo}>
            <div className={styles.userAvatar}>👤</div>
            <div className={styles.userDetails}>
              <div className={styles.userName}>User Name</div>
              <div className={styles.userStatus}>Online</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
