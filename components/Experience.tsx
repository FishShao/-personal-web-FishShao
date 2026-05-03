import styles from "./ListSection.module.css";

const items = [
  {
    idx: "Exp-1",
    label: "University of Washington — MSTI",
    meta: "2025–2026",
  },
  {
    idx: "Exp-2",
    label: "XJTLU — B.Eng Industrial Design",
    meta: "2021–2025 · GPA 3.71",
  },
  {
    idx: "Exp-3",
    label: "Joyatech — Product & UX Intern",
    meta: "2023",
  },
  {
    idx: "Exp-4",
    label: "EEG Parkinson's Project Leader",
    meta: "2024",
  },
  {
    idx: "Exp-5",
    label: "XJTLU Academic Scholarship ×3",
    meta: "2022–2024",
  },
];

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.head}>
        <h2 className={styles.title}>Experience</h2>
        <div className={styles.subtitle}>UW MSTI — Design Engineer</div>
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
