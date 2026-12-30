import Link from "next/link";
import { getCurrentUser } from "@/services/auth.service";
import { logoutAction } from "@/actions/logout.action";
import styles from "./nav.module.css";

export default async function AuthStatus() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <>
        <Link className={styles.signInButton} href="/login">
          Sign in
        </Link>
        <Link className={styles.createAccountButton} href="/signup">
          Create account
        </Link>
      </>
    );
  }

  const firstName = user.firstName.trim();
  const initial = firstName.charAt(0).toUpperCase() || "?";

  return (
    <>
      {user.role === "ADMIN" && (
        <Link className={styles.adminDashboardLink} href="/Dashboard">
          Admin dashboard
          <span aria-hidden="true">↗</span>
        </Link>
      )}
      <div className={styles.profile}>
        <button
          className={styles.profileButton}
          type="button"
          aria-label={`${firstName || "Account"} account actions`}
        >
          {initial}
        </button>
        <div className={styles.profileMenu}>
          <strong>{firstName || "Account"}</strong>
          <span>Signed in</span>
          <form action={logoutAction}>
            <button className={styles.logoutButton} type="submit">
              Log out
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
