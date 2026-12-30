import Link from "next/link";
import styles from "./tripUnavailable.module.css";

type Props = {
  from: string;
  to: string;
  destinationCountry: string;
  statusLabel: string;
  departureDate: string;
  departureTime: string | null;
  estimatedDuration: string | null;
  fare: string;
};

function TripUnavailable({
  from,
  to,
  destinationCountry,
  statusLabel,
  departureDate,
  departureTime,
  estimatedDuration,
  fare,
}: Props) {
  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="unavailable-title">
        <Link className={styles.backLink} href="/">
          <span aria-hidden="true">←</span> Browse all trips
        </Link>

        <div className={styles.statusIcon} aria-hidden="true">
          ×
        </div>
        <p className={styles.statusLabel} role="status">
          {statusLabel}
        </p>
        <h1 id="unavailable-title">
          {from} <span aria-hidden="true">→</span> {to}
        </h1>
        <p className={styles.destination}>
          Destination: <strong>{to}, {destinationCountry}</strong>
        </p>
        <p className={styles.message}>
          This trip can’t be booked right now. You can still review the
          schedule, or browse other routes for an available journey.
        </p>

        <dl className={styles.tripInfo}>
          <div>
            <dt>Departure</dt>
            <dd>{departureDate}</dd>
            <dd>{departureTime ?? "Time to be confirmed"}</dd>
          </div>
          <div>
            <dt>Journey time</dt>
            <dd>{estimatedDuration ?? "To be confirmed"}</dd>
          </div>
          <div>
            <dt>Fare per passenger</dt>
            <dd>{fare}</dd>
          </div>
        </dl>

        <Link className={styles.browseButton} href="/booking">
          See other available trips <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}

export default TripUnavailable;
