import styles from "./Connect.module.css";

export default function Connect() {
  return (
    <section id="connect" className={styles.section}>
      <div className={styles.topRight}>
        <div className={styles.contactBlock}>
          <a href="tel:+14255688056">+1 425-568-8056</a>
          <a href="mailto:sijias2@uw.edu">sijias2@uw.edu</a>
        </div>
      </div>

      <div className={styles.upper}>
        <nav className={styles.linksLeft} aria-label="Page sections">
          <a href="#about">About Me</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
        </nav>

        <div className={styles.right}>
          <div className={styles.social}>
            <a
              href="https://www.linkedin.com/in/sijia-shao-0a4154381/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/FishShao"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </div>
          <div className={styles.address}>
            Address:
            <br />
            University of Washington
            <br />
            Seattle, WA, USA
          </div>
        </div>
      </div>

      <h2 className={styles.huge}>Sijia (Fish) Shao</h2>

      <div className={styles.bar}>
        <span>Seattle, US (GMT-7)</span>
        <span className={styles.barCenter}>Design — Engineering</span>
        <span className={styles.barRight}>
          2025 All Rights Reserved — Sijia Shao
        </span>
      </div>
    </section>
  );
}
