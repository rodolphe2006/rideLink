import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./page.module.css";
import { getCurrentUser } from "@/services/auth.service";
import { redirect } from "next/navigation";
import ProfileLogoutMenu from "@/components/auth/ProfileLogoutMenu";
export const instant = false;
const navigation = [
  { label: "Overview", href: "/Dashboard", number: "01" },
  { label: "Manage Trips", href: "/Dashboard/Manage-trips", number: "02" },
  { label: "Reservations", href: "/Dashboard/reservations", number: "03" },

  { label: "Team", href: "/Dashboard/Team", number: "04" },
];

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user || user.role !== "ADMIN") {
    return redirect("/");
  }
  return (
    <div className={styles.dashboard}>
      <aside className={styles.sidebar} aria-label="Admin dashboard navigation">
        <p className={styles.sidebarLabel}>WORKSPACE</p>
        <nav className={styles.sideNav} aria-label="Dashboard sections">
          {navigation.map((item) => (
            <Link
              className={styles.sideNavLink}
              href={item.href}
              key={item.label}
            >
              <span aria-hidden="true">{item.number}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.sidebarNote}>
          <span className={styles.systemDot} aria-hidden="true" />
          <div>
            <strong>All systems operational</strong>
            <span>Last checked just now</span>
          </div>
        </div>

        <div className={styles.adminProfile}>
          <ProfileLogoutMenu
            firstName={user.firstName}
            secondName={user.secondName}
          />
          <span className={styles.adminIdentity}>
            <strong>{`${user?.firstName} ${user?.secondName}`}</strong>
            <small>Administrator</small>
          </span>
          <span className={styles.profileMore} aria-hidden="true">
            ···
          </span>
        </div>
      </aside>

      <div className={styles.mainContent}>{children}</div>
    </div>
  );
}
