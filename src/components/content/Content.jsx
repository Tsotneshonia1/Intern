import React from "react";
import styles from "./content.module.css";

function Content() {
  return (
    <main className={styles.wrapper}>
      {/* MAIN FLEX CONTAINER */}
      <div className={styles.container}>
        {/* LEFT SIDE */}
        <div className={styles.left}>
          {/* Headline container */}
          <div className={styles.headlines}>
            <h1 className={styles.titleTop}>DIGITAL SOLUTIONS</h1>
            <h1 className={styles.titleBottom}>THAT DRIVE SUCCESS</h1>
          </div>

          {/* CTA BUTTON */}
          <button className={styles.ctaBtn}>
            <span>START A PROJECT</span>
          </button>

          {/* Description */}
          <p className={styles.description}>
            At NexGen, we believe in the transformative power of digital
            solutions. Our team of experts is dedicated to helping businesses
            thrive in the fast-paced digital landscape.
          </p>

          {/* TAGS ROW */}
          <div className={styles.tags}>
            <span>MARKETING</span>
            <span>• WEBSITE DESIGN</span>
            <span>• BRANDING</span>
            <span>• WEBSITE DEVELOPMENT</span>
            <span>• MOBILE APP DEVELOPMENT</span>
            <span>• DIGITAL</span>
          </div>
        </div>

        {/* RIGHT SIDE */}
        {/* <div className={styles.right}>
          <div className={styles.previewBox}>
            <img src="/preview.png" alt="Preview" />
          </div>

          <div className={styles.projectText}>
            <h3>ESTATEIN REAL ESTATE</h3>
            <p>Web Development.</p>
          </div>
        </div>
      </div> */}

        {/* BOTTOM STATS */}
        {/* <div className={styles.statsRow}>
        <div className={styles.statBox}>
          <p className={styles.statLabel}>CLIENTS</p>
          <p className={styles.statValue}>200+</p>
        </div>

        <div className={styles.statBox}>
          <p className={styles.statLabel}>PROJECTS</p>
          <p className={styles.statValue}>280+</p>
        </div>

        <div className={styles.statBox}>
          <p className={styles.statLabel}>HAPPY CLIENTS</p>
          <p className={styles.statValue}>100%</p>
        </div>

        <div className={styles.statBox}>
          <p className={styles.statLabel}>FOLLOWER</p>
          <p className={styles.statValue}>420K</p>
        </div>

        <div className={styles.statBox}>
          <p className={styles.statLabel}>YEARS OF EXPERIENCE</p>
          <p className={styles.statValue}>10+</p>
        </div> */}
      </div>
    </main>
  );
}

export default Content;
