import styles from "./EmailReveal.module.css";

export default function EmailReveal() {
  return (
    <section className={styles.section} aria-label="Email contact">
      <div className={styles.label}>Available For Collaboration ↘</div>
      <div className={styles.emailWrap}>
        <a className={styles.email} href="mailto:sijias2@uw.edu">
          sijias2@uw.edu
        </a>
      </div>
    </section>
  );
}
