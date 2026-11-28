import { butterflyFrames } from "./butterfly-frames";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.artwork}>
        <div className={styles.butterfly} aria-hidden="true">
          <div className={styles.frames}>
            {butterflyFrames.map((frame) => (
              <pre key={frame} className={styles.frame}>{frame}</pre>
            ))}
          </div>
        </div>
        <label className={styles.motionControl}>
          <input type="checkbox" />
          Pause animation
        </label>
      </div>
      <div className={styles.footerBar}>
        <p>© 2026 Katherine Wong</p>
        <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
