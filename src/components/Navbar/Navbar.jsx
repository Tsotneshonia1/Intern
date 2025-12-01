import Link from "next/link";
import React from "react";
import styles from "./navbar.module.css";
const links = [
  { id: 1, title: "HOME", url: "/" },
  { id: 2, title: "SERVICES", url: "/" },
  { id: 3, title: "PROJECTS", url: "/" },
  { id: 4, title: "ABOUT", url: "/" },
  { id: 5, title: "CAREERS", url: "/" },
  { id: 6, title: "BLOGS", url: "/" },
];

function Navbar() {
  return (
    <div  className={styles.navbar}>
      
      {/* Left Logo */}
      <div className={styles.navLeft}>
        <Link href="/" className={styles.logo}>NexGen</Link>
      </div>

      {/* Center Menu */}
      <div className={styles.navCenter}>
        {links.map((link) => (
          <Link key={link.id} href={link.url} className={styles.navItem}>
            {link.title}
          </Link>
        ))}
      </div>

      {/* Right button */}
      <div className={styles.navRight}>
        <Link href="/contact" className={styles.contactBtn}>CONTACT US</Link>
      </div>
      
    </div>
  );
}

export default Navbar;
