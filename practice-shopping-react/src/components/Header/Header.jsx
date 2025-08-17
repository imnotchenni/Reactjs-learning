import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Header.module.css";

const Header = () => {
  const location = useLocation();
  const [isShopDropdownOpen, setIsShopDropdownOpen] = useState(false);

  const toggleShopDropdown = () => {
    setIsShopDropdownOpen(!isShopDropdownOpen);
  };

  const closeShopDropdown = () => {
    setIsShopDropdownOpen(false);
  };

  const isShopActive = (path) => {
    if (path === "/shop") {
      return location.pathname === "/shop" || location.pathname.startsWith("/shop/");
    }
    return location.pathname === path;
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.navLeft}>
          <div className={styles.logo}>
            <Link to="/">
              <h2>FreshMart</h2>
            </Link>
          </div>
          <ul className={styles.navLinks}>
            <li>
              <Link to="/" className={location.pathname === "/" ? styles.active : ""}>
                Home
              </Link>
            </li>
            <li className={styles.shopDropdown}>
              <button
                className={`${styles.shopButton} ${location.pathname === "/shop" ? styles.active : ""}`}
                onClick={toggleShopDropdown}
                onMouseEnter={() => setIsShopDropdownOpen(true)}
              >
                Shop
                <svg
                  className={`${styles.dropdownArrow} ${isShopDropdownOpen ? styles.rotated : ""}`}
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="6,9 12,15 18,9"></polyline>
                </svg>
              </button>
              {isShopDropdownOpen && (
                <div className={styles.dropdownMenu} onMouseLeave={closeShopDropdown}>
                  <Link to="/shop/fruits" className={`${styles.dropdownItem} ${isShopActive("/shop/fruits") ? styles.active : ""}`}>
                    <span className={styles.dropdownIcon}>🍎</span>
                    Fruits
                  </Link>
                  <Link to="/shop/vegetables" className={`${styles.dropdownItem} ${isShopActive("/shop/vegetables") ? styles.active : ""}`}>
                    <span className={styles.dropdownIcon}>🥬</span>
                    Vegetables
                  </Link>
                  <Link to="/shop/meat" className={`${styles.dropdownItem} ${isShopActive("/shop/meat") ? styles.active : ""}`}>
                    <span className={styles.dropdownIcon}>🥩</span>
                    Meat
                  </Link>
                  <Link to="/shop/snacks" className={`${styles.dropdownItem} ${isShopActive("/shop/snacks") ? styles.active : ""}`}>
                    <span className={styles.dropdownIcon}>🍿</span>
                    Snacks
                  </Link>
                  <Link to="/shop/milk" className={`${styles.dropdownItem} ${isShopActive("/shop/milk") ? styles.active : ""}`}>
                    <span className={styles.dropdownIcon}>🥛</span>
                    Milk
                  </Link>
                  <Link to="/shop" className={`${styles.dropdownItem} ${isShopActive("/shop") ? styles.active : ""}`}>
                    <span className={styles.dropdownIcon}>🛍️</span>
                    All
                  </Link>
                </div>
              )}
            </li>
            <li>
              <Link to="/about" className={location.pathname === "/about" ? styles.active : ""}>
                About
              </Link>
            </li>
          </ul>
        </div>

        <div className={styles.searchBar}>
          <input
            type="text"
            placeholder="Search for fruits, vegetables..."
            className={styles.searchInput}
          />
          <button className={styles.searchButton}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </button>
        </div>

        <div className={styles.navRight}>
          <div className={styles.cartIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span className={styles.cartCount}>3</span>
          </div>
          <div className={styles.authButtons}>
            <button className={styles.loginBtn}>Login</button>
            <button className={styles.signupBtn}>Sign Up</button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
