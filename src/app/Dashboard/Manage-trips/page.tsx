import { getTripsService } from "@/services/trip.service";
import { formatFare } from "@/utils/formatFare";
import styles from "../page.module.css";
import CreateTripForm from "./CreateTripForm";
import CancelTripButton from "./CancelTripButton";

async function ManageTrips() {
  const trips = await getTripsService();

  return (
    <main className={styles.sectionPage} data-dashboard-page="manage-trips">
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>ROUTE OPERATIONS</p>
          <h1>Manage trips</h1>
          <p className={styles.pageIntro}>
            Review trip capacity, reservations, and operating status.
          </p>
        </div>
      </header>
      <CreateTripForm />

      {trips.length === 0 ? (
        <section className={styles.panel} role="status">
          <h2>No trips yet</h2>
          <p>Create a trip to start managing routes and reservations.</p>
        </section>
      ) : (
        <section className={styles.tripCards} aria-label="All trips">
          {trips.map((trip) => (
            <article className={styles.tripCard} key={trip.id}>
              <div className={styles.tripCardHeader}>
                <div>
                  <p className={styles.panelEyebrow}>
                    {trip.destinationCountry}
                  </p>
                  <h2 className={styles.tripRoute}>
                    {trip.from} <span aria-hidden="true">→</span> {trip.to}
                  </h2>
                </div>
                <span
                  className={`${styles.tripStatus} ${
                    trip.status === "AVAILABLE"
                      ? styles.statusConfirmed
                      : trip.status === "CANCELLED"
                        ? styles.statusCancelled
                        : styles.statusPending
                  }`}
                >
                  {trip.status.charAt(0) + trip.status.slice(1).toLowerCase()}
                </span>
              </div>

              <div className={styles.tripCardDetails}>
                <div>
                  <span>Reservations</span>
                  <strong>{trip.reservationCount}</strong>
                </div>
                <div>
                  <span>Seats remaining</span>
                  <strong>
                    {trip.availableSeats} <small>/ {trip.totalSeats}</small>
                  </strong>
                </div>
                <div>
                  <span>Fare per seat</span>
                  <strong>
                    {formatFare(Number(trip.fare), trip.displayCurrency)}
                  </strong>
                </div>
                <div>
                  <span>Journey time</span>
                  <strong>{trip.estimatedDuration} min</strong>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default ManageTrips;
