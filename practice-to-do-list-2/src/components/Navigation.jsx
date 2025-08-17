import styles from "./Navigation.module.css";

const Navigation = ({
  onLoginClick,
  onSignInClick,
  isLoggedIn,
  onLogout,
  onToggleSidebar,
}) => {
  return (
    <nav className={styles.navigation}>
      <div className={styles.navContainer}>
        <div className={styles.navLeft}>
          <button className={styles.menuButton} onClick={onToggleSidebar}>
            ☰
          </button>
          <div className={styles.logo}>
            <h2>ToDo App</h2>
          </div>
        </div>
        <div className={styles.navButtons}>
          {isLoggedIn ? (
            <button onClick={onLogout} className={styles.logoutBtn}>
              Logout
            </button>
          ) : (
            <>
              <button onClick={onSignInClick} className={styles.signInBtn}>
                Sign In
              </button>
              <button onClick={onLoginClick} className={styles.loginBtn}>
                Login
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
