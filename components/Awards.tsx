import styles from "./ListSection.module.css";

const items = [
  {
    idx: "01",
    label: "Semi-Finalist — 2023 UXDA Award",
    meta: "2023",
  },
  {
    idx: "02",
    label: "2nd Prize — Kärcher Studio Industry Collaboration",
    meta: "2024",
  },
  {
    idx: "03",
    label: "Honor Award — Interdisciplinary Design Workshop",
    meta: "2024",
  },
  {
    idx: "04",
    label: "2nd Prize — XJTLU Student Research Symposium",
    meta: "2023",
  },
  {
    idx: "05",
    label: "University Academic Achievement Scholarship ×3",
    meta: "2022–2024",
  },
];

export default function Awards() {
  return (
    <section id="awards" className={styles.section}>
      <div className={styles.head}>
        <h2 className={styles.title}>Awards</h2>
        <div className={styles.subtitle}>Recognition</div>
      </div>
      <ul className={styles.list}>
        {items.map((it) => (
          <li key={it.idx} className={styles.row}>
            <span className={styles.idx}>{it.idx}</span>
            <span className={styles.label}>{it.label}</span>
            <span className={styles.meta}>{it.meta}</span>
            <span className={styles.arrow} aria-hidden>↗</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
