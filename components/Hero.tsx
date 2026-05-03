import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.topBar}>
        <div className={styles.location}>Based in Seattle, US</div>
      </div>

      <div className={styles.stage}>
        <h1 className={styles.display}>
          <span>Sijia (Fish)</span>
          <span className={styles.line2}>Shao</span>
        </h1>

        <div className={styles.photoWrap}>
          <div className={styles.photoBackdrop} aria-hidden />
          <div className={styles.roles}>
            / Design Engineer
            <br />
            / Product Manager
            <br />
            / Full-Stack Designer
          </div>
          <div className={styles.photo}>
            <Image
              src="/media/hero.jpg"
              alt="Sijia Shao portrait"
              width={753}
              height={941}
              sizes="(max-width: 900px) 70vw, 380px"
              priority
            />
          </div>
        </div>
      </div>

      <p className={styles.bio}>
        I&apos;m a full-stack designer, engineer, and product manager,
        <br />
        who builds at the intersection of hardware,
        <br />
        software, and human experience.
      </p>

      <a href="#projects" className={styles.scrollCue}>
        Projects ↘
      </a>
    </section>
  );
}
