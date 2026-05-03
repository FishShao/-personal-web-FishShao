import styles from "./Projects.module.css";

type Project = {
  idx: string;
  title: string;
  roles: string[];
  problem: string;
  whatIDid: string;
  outcome: string;
};

const projects: Project[] = [
  {
    idx: "00-1",
    title: "EEG Parkinson's Device",
    roles: ["Project Leader", "Product Definition", "Cross-Functional"],
    problem:
      "Existing EEG devices lack adaptive interfaces for motor-impaired users.",
    whatIDid:
      "Led product definition from clinical research to prototype. Mapped patient interaction flows around tremor patterns. Introduced airbag stabilization as key differentiator.",
    outcome:
      "Delivered product brief to enterprise partners. Cross-functional team of researchers, designers & clinicians.",
  },
  {
    idx: "00-2",
    title: "Seal By Sale App",
    roles: ["Product Manager", "UX Designer", "Hardware Integration"],
    problem:
      "Cafés lose revenue on expiring food with no targeted sales channel.",
    whatIDid:
      "Full product cycle — user research, competitive analysis, UI iteration, NFC hardware integration with Arduino.",
    outcome:
      "Semi-finalist, 2023 UXDA Award. Validated NFC payment flow end-to-end.",
  },
  {
    idx: "00-3",
    title: "Kärcher Compost",
    roles: ["Market Researcher", "Product Designer"],
    problem:
      "Home composting lacks products that balance function and residential aesthetics.",
    whatIDid:
      "Market research, user interviews, independent product design for residential & agricultural contexts.",
    outcome:
      "2nd Place, Kärcher Industry Collaboration. Expanded addressable market to 2 segments.",
  },
  {
    idx: "00-4",
    title: "Huangtai Road Revitalization",
    roles: ["Interaction Designer", "Project Manager"],
    problem:
      "Heritage districts lose identity as tourism scales without strategy.",
    whatIDid:
      "Field research with residents & tourists. Stakeholder mapping across government, community & business. Data-driven sustainable development plan.",
    outcome:
      "Honor Award — Progressive Heritage Interventions 2024.",
  },
  {
    idx: "00-5",
    title: "Joyatech Internship",
    roles: ["Product & UX Research Intern"],
    problem:
      "Wearable cooling market lacks clear differentiation and positioning.",
    whatIDid:
      "Competitive landscape analysis across 3 product categories. User interviews → personas → product requirements.",
    outcome:
      "Positioning strategy delivered to product team. Informed feature prioritization for next cycle.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.head}>
        <h2 className={styles.title}>Projects</h2>
        <div className={styles.count}>Proj / {projects.length}</div>
      </div>

      <div className={styles.grid}>
        {projects.map((p) => (
          <article key={p.idx} className={styles.col} tabIndex={0}>
            <div className={styles.idx}>{p.idx}</div>
            <h3 className={styles.colTitle}>{p.title}</h3>

            <div className={styles.expand}>
              <div className={styles.expandInner}>
                <div className={styles.roles}>
                  {p.roles.map((r) => (
                    <div key={r}>/ {r}</div>
                  ))}
                </div>

                <dl className={styles.detail}>
                  <dt className={styles.detailLabel}>Problem</dt>
                  <dd className={styles.detailBody}>{p.problem}</dd>

                  <dt className={styles.detailLabel}>What I Did</dt>
                  <dd className={styles.detailBody}>{p.whatIDid}</dd>

                  <dt className={styles.detailLabel}>Outcome</dt>
                  <dd className={styles.detailBody}>{p.outcome}</dd>
                </dl>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
