import styles from "./Nav.module.css";

const links = [
  { href: "#about", label: "About Me" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#connect", label: "Connect" },
];

export default function Nav() {
  return (
    <nav className={styles.nav} aria-label="Primary">
      <a href="#home" className={styles.brand} aria-label="Sijia Shao — Home">
        <span>Sijia</span>
        <span>Shao</span>
      </a>
      <div className={styles.links}>
        {links.map((l) => (
          <a key={l.href} href={l.href} className={styles.link}>
            [ {l.label} ]
          </a>
        ))}
      </div>
      <a href="mailto:sijias2@uw.edu" className={styles.cta}>
        Contact Me <span aria-hidden>↗</span>
      </a>
    </nav>
  );
}
