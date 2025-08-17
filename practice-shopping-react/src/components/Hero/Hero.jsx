import React from "react";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <div className={styles.heroLeft}>
          <h1 className={styles.heroTitle}>
            Fresh & Healthy
            <span className={styles.highlight}> Fruits</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Discover the finest selection of organic fruits delivered fresh to
            your doorstep. Taste the difference nature makes.
          </p>
          <div className={styles.heroButtons}>
            <button className={styles.primaryBtn}>Shop Now</button>
            <button className={styles.secondaryBtn}>Learn More</button>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>500+</span>
              <span className={styles.statLabel}>Happy Customers</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>50+</span>
              <span className={styles.statLabel}>Fruit Varieties</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>24h</span>
              <span className={styles.statLabel}>Fast Delivery</span>
            </div>
          </div>
        </div>

        <div className={styles.heroRight}>
          <div className={styles.fruitImage}>
            <img
              src="/Image 1.png"
              alt="Fresh fruits basket"
              className={styles.fruitImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
