import { Suspense } from "react";
import Link from "next/link";
import styles from "./nav.module.css";
import AuthStatus from "./AuthStatus";

const links = [{ name: "Home", href: "/" }];

function Nav() {
  return (
    <header className={styles.header}>
      <div className={styles.navbar}>
        <Link
          className={styles.brand}
          href="/"
          aria-label="RideLink home"
        >
          <span className={styles.brandMark} aria-hidden="true">
            R
          </span>
          <span>
            Ride<span className={styles.brandAccent}>Link</span>
          </span>
        </Link>

        <nav
          className={styles.navigation}
          aria-label="Main navigation"
        >
          <div className={styles.navLinks}>
            {links.map((l) => (
              <Link href={l.href} key={l.name}>
                {l.name}
              </Link>
            ))}
          </div>
          <Link className={styles.navCta} href="/booking">
            Find your ride <span aria-hidden="true">↗</span>
          </Link>
        </nav>
        <div className={styles.accountActions}>
          <Suspense
            fallback={<span className={styles.authStatusFallback} aria-hidden="true" />}
          >
            <AuthStatus />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

export default Nav;
