import Link from "next/link";
import type { Trip } from "@prisma/client";
import styles from "./tripCard.module.css";

type TripCardProps = {
  trips: Trip[];
};

function formatFare(amount: Trip["fare"], currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

function formatDepartureDate(date: Date) {
  return new Intl.DateTimeFormat("en", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(date);
}

function formatDepartureTime(date: Date) {
  return new Intl.DateTimeFormat("en", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(date);
}

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) return `${hours} hr`;
  if (hours === 0) return `${remainingMinutes} min`;
  return `${hours} hr ${remainingMinutes} min`;
}

function TripCard({ trips }: TripCardProps) {
  return (
    <section className={styles.tripsSection} aria-labelledby="trips-heading">
      <header className={styles.tripsHeader}>
        <p className={styles.tripsEyebrow}>YOUR NEXT JOURNEY</p>
        <h2 id="trips-heading">Available trips</h2>
        <p className={styles.tripsIntro}>
          Choose a route and find the departure that works for you.
        </p>
      </header>

      {trips.length === 0 ? (
        <div className={styles.emptyState} role="status">
          <span className={styles.emptyIcon} aria-hidden="true">
            ↗
          </span>
          <h3>No trips available</h3>
          <p>
            There are no departures to show right now. Please check again soon.
          </p>
        </div>
      ) : (
        <div className={styles.tripsGrid}>
          {trips.map((trip) => {
            const isAvailable =
              trip.status === "AVAILABLE" && trip.availableSeats > 0;

            return (
              <article className={styles.tripCard} key={trip.id}>
                <Link className={styles.tripLink} href={`/trip/${trip.id}`}>
                  <div
                    className={styles.tripImage}
                    role="img"
                    aria-label={`View of ${trip.to}`}
                    style={{ backgroundImage: `url("${trip.image}")` }}
                  >
                    <span className={styles.tripTag}>
                      {isAvailable ? "Seats available" : "Fully booked"}
                    </span>
                  </div>
                  <div className={styles.tripDetails}>
                    <p className={styles.tripLabel}>
                      {trip.from} <span aria-hidden="true">→</span> {trip.to}
                    </p>
                    <h3>
                      {trip.to}, {trip.destinationCountry}
                    </h3>
                    <div
                      className={styles.tripSchedule}
                      aria-label="Trip schedule"
                    >
                      <div className={styles.scheduleItem}>
                        <span className={styles.scheduleLabel}>
                          TRIP DURATION
                        </span>
                        <strong className={styles.duration}>
                          {formatDuration(trip.estimatedDuration)}
                        </strong>
                        <span className={styles.durationHint}>
                          Estimated journey time
                        </span>
                      </div>
                    </div>
                    <div className={styles.tripFooter}>
                      <div>
                        <span className={styles.tripCurrencyLabel}>
                          Fare per passenger
                        </span>
                        <strong>
                          {formatFare(trip.fare, trip.displayCurrency)}
                        </strong>
                      </div>
                      <span className={styles.tripSeats}>
                        {trip.availableSeats} seats left
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default TripCard;
