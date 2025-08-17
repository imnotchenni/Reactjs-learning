import React from "react";
import styles from "./About.module.css";

const About = () => {
  return (
    <div className={styles.aboutContainer}>
      <div className={styles.aboutContent}>
        <div className={styles.aboutLeft}>
          <div className={styles.vegetableImage}>
            <img 
              src="/Image 44.png" 
              alt="Fresh vegetables and fruits in wooden crate" 
              className={styles.vegetableImg}
            />
          </div>
        </div>
        
        <div className={styles.aboutRight}>
          <h1 className={styles.aboutTitle}>About Our Brand</h1>
          <p className={styles.aboutSubtitle}>
            Delivering Fresh & Quality Products Since 2010
          </p>
          <div className={styles.aboutText}>
            <p>
              We are passionate about bringing the finest selection of organic fruits, 
              fresh dairy products, and premium groceries directly to your doorstep. 
              Our commitment to quality and freshness has made us a trusted name in 
              the community for over a decade.
            </p>
            <p>
              Every product in our collection is carefully selected from local farmers 
              and trusted suppliers who share our values of sustainability and excellence. 
              From crisp apples to artisanal cheeses, we ensure that only the best 
              reaches your table.
            </p>
          </div>
          <div className={styles.aboutStats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>13+</span>
              <span className={styles.statLabel}>Years of Experience</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>1000+</span>
              <span className={styles.statLabel}>Happy Families</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>50+</span>
              <span className={styles.statLabel}>Local Partners</span>
            </div>
          </div>
          <button className={styles.learnMoreBtn}>Learn More</button>
        </div>
      </div>
    </div>
  );
};

export default About;
