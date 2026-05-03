import Image from "next/image";
import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.topLabel}>About Me</div>
      <div className={styles.center}>
        <div className={styles.photo}>
          <Image
            src="/media/profile.jpg"
            alt="Sijia Shao portrait"
            width={753}
            height={753}
            sizes="(max-width: 900px) 60vw, 260px"
            priority
          />
        </div>
        <h2 className={styles.greeting}>
          <span>Hello!</span>
          <span>I&apos;m Fish Shao</span>
        </h2>
        <div className={styles.subLabel}>My Background ↘</div>
        <p className={styles.body}>
          UW MSTI (MS in Technology Innovation) student with a background in
          Industrial Design (XJTLU). I am a design engineer and product manager
          with roots in industrial design and branches in embedded systems,
          AI, and full-stack development.
        </p>
      </div>
    </section>
  );
}
