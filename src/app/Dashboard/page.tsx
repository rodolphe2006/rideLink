import styles from "./page.module.css";
import RecentReservationsTable from "./RecentReservationsTable";
import { getCurrentUser } from "@/services/auth.service";
import { getReservedSeatTodayService } from "@/services/seat.service";
import { formatDashboardDate, formatDateKey } from "@/utils/formatDate";
import { formatRevenue } from "@/utils/formatRevenue";
import { connection } from "next/server";
import { getRevenueTodayService } from "@/services/reservation.service";
import {
  countTripsService,
  getBusiestTripService,
} from "@/services/trip.service";
import { getRecentReservationsAction } from "@/actions/getReservations";

async function DashboardPage() {
  await connection();
  const now = new Date();
  const today = formatDashboardDate(now);
  const todayDateKey = formatDateKey(now);
  const [
    user,
    reservedSeatsToday,
    revenuToday,
    busiestTrip,
    todaysDeparture,
    reservations,
  ] = await Promise.all([
    getCurrentUser(),
    getReservedSeatTodayService(todayDateKey),
    getRevenueTodayService(todayDateKey),
    getBusiestTripService(),
    countTripsService(),
    getRecentReservationsAction(),
  ]);
  const metrics = [
    {
      label: "Departures today",
      value: todaysDeparture,

      bars: [42, 58, 48, 76, 62, 92, 70],
    },
    {
      label: "Seats reserved today",
      value: reservedSeatsToday?.count ?? 0,

      bars: [38, 52, 48, 68, 61, 82, 74],
    },
    {
      label: "Revenue today",
      value: formatRevenue(revenuToday.amount),

      bars: [35, 44, 60, 53, 78, 71, 94],
    },
  ];

  return (
    <main
      className={styles.sectionPage}
      data-dashboard-page="overview"
      id="overview"
    >
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>{today}</p>
          <h1>Operations overview</h1>
          <p className={styles.pageIntro}>
            A clear view of today&apos;s journeys, bookings, and fleet.
          </p>
        </div>
        <span className={styles.previewBadge}>
          <span aria-hidden="true" />
          Dashboard preview
        </span>
      </header>

      <section className={styles.welcomePanel} aria-labelledby="welcome-title">
        <div className={styles.welcomeCopy}>
          <p>YOUR NETWORK, AT A GLANCE</p>
          <h2 id="welcome-title">
            Good morning, {user?.firstName}
            <span>.</span>
          </h2>
          <span>
            The roads are moving well today. Here&apos;s your operation so far.
          </span>
        </div>
        <div className={styles.welcomeRoute} aria-label="Featured route">
          <span className={styles.routeCaption}>BUSIEST CORRIDOR TODAY</span>
          <div>
            <strong>{busiestTrip?.from}</strong>
            <span aria-hidden="true">↗</span>
            <strong>{busiestTrip?.to}</strong>
          </div>
          <span className={styles.routeBookings}>
            {busiestTrip?.availableSeats} seat left
          </span>
        </div>
        <span className={styles.panelOrb} aria-hidden="true" />
      </section>

      <section className={styles.metrics} aria-label="Today's key metrics">
        {metrics.map((metric) => (
          <article className={styles.metricCard} key={metric.label}>
            <div className={styles.metricTopline}>
              <span>{metric.label}</span>
            </div>
            <strong className={styles.metricValue}>{metric.value}</strong>
            <div className={styles.metricBottomline}>
              <span className={styles.sparkline} aria-hidden="true">
                {metric.bars.map((height, barIndex) => (
                  <i
                    key={`${metric.label}-${barIndex}`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </span>
            </div>
          </article>
        ))}
      </section>

      <div className={styles.secondaryGrid}>
        <RecentReservationsTable reservations={reservations} />
      </div>

      <footer className={styles.dashboardFooter}>
        <span>RideLink Operations · Preview with sample data</span>
        <span>Designed for the journey ahead.</span>
      </footer>
    </main>
  );
}

export default DashboardPage;
