import styles from "../page.module.css";

const systems = [
  {
    name: "Booking platform",
    description: "Search, seat selection, and ticket reservation",
    state: "Operational",
    uptime: "99.98%",
  },
  {
    name: "Payment processing",
    description: "Passenger checkout and payment confirmation",
    state: "Operational",
    uptime: "99.95%",
  },
  {
    name: "Trip information",
    description: "Routes, timetables, fares, and availability",
    state: "Operational",
    uptime: "99.99%",
  },
];

function SystemStatusPage() {
  return (
    <main className={styles.sectionPage} data-dashboard-page="system-status">
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>SERVICE HEALTH</p>
          <h1>System status</h1>
          <p className={styles.pageIntro}>
            A quick pulse check on the services keeping journeys connected.
          </p>
        </div>
        <span className={styles.previewBadge}>
          <span aria-hidden="true" />
          Dashboard preview
        </span>
      </header>

      <section className={styles.systemBanner} aria-labelledby="system-title">
        <span className={styles.systemBannerIcon} aria-hidden="true">
          ✓
        </span>
        <div>
          <p>ALL SERVICES AVAILABLE</p>
          <h2 id="system-title">Everything is running smoothly.</h2>
          <span>Last checked today at 08:02 EAT</span>
        </div>
      </section>

      <section className={styles.panel} aria-labelledby="services-title">
        <div className={styles.panelHeader}>
          <div>
            <p className={styles.panelEyebrow}>CURRENT STATUS</p>
            <h2 id="services-title">Core services</h2>
          </div>
          <span className={styles.liveLabel}>
            <i aria-hidden="true" /> ALL CLEAR
          </span>
        </div>
        <div className={styles.systemList}>
          {systems.map((system) => (
            <article className={styles.systemRow} key={system.name}>
              <span className={styles.systemDot} aria-hidden="true" />
              <div>
                <strong>{system.name}</strong>
                <span>{system.description}</span>
              </div>
              <span className={styles.systemUptime}>{system.uptime}</span>
              <span className={styles.systemState}>{system.state}</span>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.statusFootnote}>
        <span className={styles.panelEyebrow}>INCIDENT HISTORY</span>
        <p>No incidents reported today. Your network is ready for the road.</p>
      </section>
    </main>
  );
}

export default SystemStatusPage;
