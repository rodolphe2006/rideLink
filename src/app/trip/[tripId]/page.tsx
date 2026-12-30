export const instant = false;

import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  checkTripAvailabilityService,
  getTripService,
} from "@/services/trip.service";
import {
  formatTripDate,
  formatTripDuration,
  formatTripTime,
} from "@/lib/trip-format";
import TripUnavailable from "./TripUnavailable";
import styles from "./page.module.css";
import { getCurrentUser } from "@/services/auth.service";

type Props = {
  params: Promise<{ tripId: string }>;
};

function formatFare(amount: number, currency: string) {
  const formattedAmount = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(amount);

  return currency === "USD"
    ? `$${formattedAmount}`
    : `${formattedAmount} ${currency}`;
}

function formatDepartureDate(date: Date) {
  return formatTripDate(date, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

async function Trip({ params }: Props) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }
  const { tripId } = await params;
  const trip = await getTripService(tripId);

  if (!trip) notFound();

  const isAvailable = await checkTripAvailabilityService(tripId);
  const statusLabel = trip.status;
  const fare = formatFare(trip.fare, trip.displayCurrency);
  const departureDate = formatDepartureDate(trip.departureDate);

  if (!isAvailable) {
    return (
      <TripUnavailable
        from={trip.from}
        to={trip.to}
        destinationCountry={trip.destinationCountry}
        statusLabel={statusLabel}
        departureDate={departureDate}
        departureTime={formatTripTime(trip.departureDate)}
        estimatedDuration={formatTripDuration(trip.estimatedDuration)}
        fare={fare}
      />
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link className={styles.backLink} href="/booking">
          <span aria-hidden="true">←</span> All trips
        </Link>

        <section className={styles.tripPanel} aria-labelledby="trip-title">
          <div className={styles.tripHeading}>
            <div>
              <p className={styles.eyebrow}>INTERNATIONAL COACH</p>
              <h1 id="trip-title">
                {trip.from} <span aria-hidden="true">→</span> {trip.to}
              </h1>
              <p className={styles.destination}>
                Your destination:{" "}
                <strong>
                  {trip.to}, {trip.destinationCountry}
                </strong>
              </p>
            </div>
            <p className={`${styles.status} ${styles.available}`} role="status">
              <span aria-hidden="true" />
              Seats available
            </p>
          </div>

          <div className={styles.summary}>
            <div className={styles.summaryItem}>
              <span>Departure</span>
              <strong>{departureDate}</strong>
              <small>{formatTripTime(trip.departureDate)}</small>
            </div>
            <div className={styles.summaryItem}>
              <span>Journey time</span>
              <strong>{formatTripDuration(trip.estimatedDuration)}</strong>
              <small>Estimated duration</small>
            </div>
            <div className={styles.summaryItem}>
              <span>Seats left</span>
              <strong>
                {trip.availableSeats} <small>of {trip.totalSeats}</small>
              </strong>
              <small>Availability can change</small>
            </div>
            <div className={`${styles.summaryItem} ${styles.fareItem}`}>
              <span>Fare per passenger</span>
              <strong>{fare}</strong>
              <small>Displayed in {trip.displayCurrency}</small>
            </div>
          </div>

          <div className={styles.detailsGrid}>
            <section
              className={styles.detailCard}
              aria-labelledby="route-heading"
            >
              <h2 id="route-heading">Your journey</h2>
              <div className={styles.route}>
                <div className={styles.routePoint}>
                  <span className={styles.routeDot} aria-hidden="true" />
                  <div>
                    <span>DEPARTING FROM</span>
                    <strong>{trip.from}</strong>
                    <small>
                      {departureDate} · {formatTripTime(trip.departureDate)}
                    </small>
                  </div>
                </div>
                <div className={styles.routeLine} aria-hidden="true" />
                <div className={styles.routePoint}>
                  <span
                    className={`${styles.routeDot} ${styles.destinationDot}`}
                    aria-hidden="true"
                  />
                  <div>
                    <span>ARRIVING IN</span>
                    <strong>{trip.to}</strong>
                    <small>{trip.destinationCountry}</small>
                  </div>
                </div>
              </div>
            </section>

            <section
              className={styles.detailCard}
              aria-labelledby="photo-heading"
            >
              <h2 id="photo-heading">Destination photo</h2>
              <div
                className={styles.tripPhoto}
                role="img"
                aria-label={`View of ${trip.to}`}
                style={{ backgroundImage: `url("${trip.image}")` }}
              />
            </section>
          </div>

          <div className={styles.bookingBar}>
            <div>
              <span>Per passenger</span>
              <strong>{fare}</strong>
            </div>
            <Link
              className={styles.bookButton}
              href={`/choose-seat?tripId=${trip.id}`}
            >
              Choose your seat <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Trip;
