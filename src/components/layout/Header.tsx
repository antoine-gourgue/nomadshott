import Link from "next/link";
import styles from "./Header.module.css";

/**
 * Fixed site header: the name and the contact button. Fades in after the opening wordmark.
 */
export function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        NOMADSHOTT
      </Link>
      <Link href="/contact" className={styles.contact}>
        Me contacter
      </Link>
    </header>
  );
}
