import Link from "next/link";
import TripCard from "../../../components/tripCard/TripCard";
import styles from "./page.module.css";
import { getTripsService } from "@/services/trip.service";
import BookingNotification from "@/components/notification/BookingNotification";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function Booking({ searchParams }: Props) {
  const { booking, signup, login } = await searchParams;
  const trips = await getTripsService();
  return (
    <main className={styles.bookingPage}>
      {booking === "confirmed" && (
        <BookingNotification
          type="success"
          title="Your trip is booked!"
          message="Your seat is confirmed. You can choose another trip whenever you’re ready."
        />
      )}
      {signup === "success" && (
        <BookingNotification
          type="success"
          title="Welcome to RideLink!"
          message="Your account is ready. You can now book your next trip easily."
        />
      )}
      {login === "success" && (
        <BookingNotification
          type="success"
          title="Welcome back!"
          message="You’re logged in and ready to book your next trip."
        />
      )}
      <section className={styles.welcome} aria-labelledby="welcome-title">
        <div className={styles.welcomeCopy}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true" />
            YOUR NEXT JOURNEY STARTS HERE
          </p>
          <h1 id="welcome-title">
            A better trip
            <br />
            begins with <em>RideLink.</em>
          </h1>
          <p className={styles.intro}>
            Pick your destination, find a seat you love, and we’ll help make
            getting there feel easy.
          </p>
          <Link className={styles.startLink} href="#available-trips">
            Find your trip <span aria-hidden="true">↓</span>
          </Link>
        </div>

        <aside className={styles.welcomeNote} aria-label="Booking steps">
          <p className={styles.noteLabel}>A LITTLE MORE COMFORT, EVERY STEP</p>
          <ol className={styles.steps}>
            <li>
              <span>01</span>
              <div>
                <strong>Choose your route</strong>
                <small>See where we can take you.</small>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <strong>Pick your seats</strong>
                <small>Choose one seat or travel together.</small>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <strong>Review your fare</strong>
                <small>Your total updates as you choose.</small>
              </div>
            </li>
          </ol>
        </aside>
      </section>

      <div id="available-trips">
        <TripCard trips={trips} />
      </div>
    </main>
  );
}

export default Booking;
