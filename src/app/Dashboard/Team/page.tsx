import { sendInvitation } from "@/repositories/Invitation.repository";
import styles from "./team.module.css";
import Link from "next/link";

const team = [
  {
    id: "1",
    name: "Jean Mukasa",
    email: "jean@ridlink.com",
    role: "ADMIN",
    status: "ACTIVE",
    joined: "Nov 2026",
  },
  {
    id: "2",
    name: "Sarah Kabera",
    email: "sarah@ridlink.com",
    role: "EMPLOYEE",
    status: "ACTIVE",
    joined: "Dec 2026",
  },
  {
    id: "3",
    name: "Patrick N.",
    email: "patrick@ridlink.com",
    role: "EMPLOYEE",
    status: "INVITED",
    joined: "-",
  },
];

function TeamPage() {
  return (
    <main className={styles.sectionPage} data-dashboard-page="team">
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>TEAM · ACCESS MANAGEMENT</p>

          <h1>Team overview</h1>

          <p className={styles.pageIntro}>
            Manage employees, roles, and invitations across RideLink.
          </p>
        </div>

        <Link href="/Dashboard/Team/invite" className={styles.primaryButton}>
          Invite employee
        </Link>
      </header>

      <section className={styles.sectionStats} aria-label="Team totals">
        <article className={styles.sectionStat}>
          <span>Total employees</span>
          <strong>12</strong>
          <small>Registered accounts</small>
        </article>

        <article className={styles.sectionStat}>
          <span>Active now</span>
          <strong>09</strong>
          <small>Currently available</small>
        </article>

        <article className={styles.sectionStat}>
          <span>Pending invites</span>
          <strong>03</strong>
          <small>Waiting for acceptance</small>
        </article>
      </section>

      <section className={styles.panel} aria-labelledby="team-list-title">
        <div className={styles.panelHeader}>
          <div>
            <p className={styles.panelEyebrow}>STAFF DIRECTORY</p>

            <h2 id="team-list-title">Employees</h2>
          </div>

          <span className={styles.fleetCount}>12 members</span>
        </div>

        <div className={styles.teamList}>
          {team.map((member) => (
            <article key={member.id} className={styles.teamMember}>
              <span className={styles.avatar}>
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>

              <div className={styles.memberInfo}>
                <div className={styles.memberTop}>
                  <strong>{member.name}</strong>

                  <span
                    className={
                      member.status === "ACTIVE"
                        ? styles.statusConfirmed
                        : styles.statusPending
                    }
                  >
                    {member.status}
                  </span>
                </div>

                <p>{member.email}</p>

                <div className={styles.memberMeta}>
                  <span>{member.role}</span>

                  <span>Joined {member.joined}</span>
                </div>
              </div>

              <button className={styles.actionButton}>Manage</button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default TeamPage;
