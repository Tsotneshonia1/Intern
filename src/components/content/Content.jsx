import React from "react";
import styles from "./content.module.css";

function Content() {
  return (
    <main className={styles.wrapper}>
      {/* MAIN FLEX CONTAINER */}
      <div className={styles.container}>
        {/* LEFT SIDE */}
        <div className={styles.left}>
          <div className={styles.headlines}>
            <h1 className={styles.titleTop}>DIGITAL SOLUTIONS</h1>

            <button className={styles.ctaBtn}>
              <div className={styles.shapeWrapper}>
                <img src="/Shape.svg" alt="shape" className={styles.shape} />

                <div className={styles.iconCircle}>
                  <img src="/Icon.svg" alt="icon" />
                </div>
              </div>

              <span>START A PROJECT</span>
            </button>

            <h1 className={styles.titleBottom}>THAT DRIVE SUCCESS</h1>
          </div>

          {/* DESCRIPTION */}
          <p className={styles.description}>
            At NexGen, we believe in the transformative power of digital
            solutions. Our team of experts is dedicated to helping businesses
            thrive in the fast-paced digital landscape.
          </p>

          {/* TAGS */}
          <div className={styles.tags}>
            <span>MARKETING</span>
            <span>• WEBSITE DESIGN</span>
            <span>• BRANDING</span>
            <span>• WEBSITE DEVELOPMENT</span>
            <span>• MOBILE APP DEVELOPMENT</span>
            <span>• DIGITAL</span>
          </div>
        </div>

        <div className={styles.card}>
          {/* Overlay Button */}

          <button className={styles.cardBtn}>
            
            <img src="/icon.png" alt="icon" />
          </button>

          {/* Card Image */}
          <img src="/image.svg" alt="image" className={styles.cardImg} />

          {/* Text Section */}
          <div className={styles.cardInfo}>
            <h3 className={styles.cardTitle}>ESTATEIN REAL ESTATE</h3>
            <p className={styles.cardText}>Web Development.</p>
          </div>
        </div>
      </div>

      {/* BOTTOM STATS */}
      <div className={styles.statsRow}>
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
        </div>
        <div className={styles.statButton}>
          <img src="/Vector.png" alt="icon"  className={styles.moreIcon}/>
          <p className={styles.statLabel}>KNOW MORE</p>
        </div>
        
      </div>
    </main>
  );
}

export default Content;
