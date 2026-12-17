import Link from "next/link";
import SiteNav from "../site-nav";
import styles from "./courses.module.css";

export default function CoursesLayout({ children }) {
  return (
    <div id="top" className={styles.page}>
      <SiteNav courses />
      {children}
      <footer className={styles.footer}>
        <Link href="/">← Recompile</Link>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
