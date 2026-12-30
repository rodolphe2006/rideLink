import styles from "./page.module.css";
import { formatFare } from "@/utils/formatFare";
import { formatTripDate } from "@/lib/trip-format";
import type { getRecentReservationsService } from "@/services/reservation.service";

type Reservation = Awaited<
  ReturnType<typeof getRecentReservationsService>
>[number];

type Props = {
  reservations: Reservation[];
};

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function formatDepartureTime(time: Reservation["departureTime"]) {
  return time === "SEVEN_PM" ? "7:00 PM" : "10:00 PM";
}

export default function RecentReservationsTable({ reservations }: Props) {
  return (
    <section
      className={styles.panel}
      id="reservations"
      aria-labelledby="reservations-title"
    >
      <div className={styles.panelHeader}>
        <div>
          <p className={styles.panelEyebrow}>LATEST ACTIVITY</p>
          <h2 id="reservations-title">Recent reservations</h2>
        </div>
        <span className={styles.recordCount}>{reservations.length} shown</span>
      </div>

      {reservations.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📋</div>
          <h3>No reservations found</h3>
          <p>There are no reservations matching your search.</p>
        </div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.reservationTable}>
            <thead>
              <tr>
                <th scope="col">Passenger</th>
                <th scope="col">Route</th>
                <th scope="col">Departure</th>
                <th scope="col">Seat</th>
                <th scope="col">Fare</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation.id}>
                  <td>
                    <div className={styles.passenger}>
                      <span>{getInitials(reservation.passengerName)}</span>
                      <span>
                        <strong>{reservation.passengerName}</strong>
                        <small>
                          Booked{" "}
                          {formatTripDate(reservation.createdAt, {
                            day: "numeric",
                            month: "short",
                          })}
                        </small>
                      </span>
                    </div>
                  </td>
                  <td>
                    {reservation.trip.from} <span aria-hidden="true">→</span>{" "}
                    {reservation.trip.to}
                  </td>
                  <td>
                    <div className={styles.departureDateCell}>
                      <strong>
                        {formatTripDate(
                          new Date(
                            `${reservation.departureDate}T00:00:00.000Z`,
                          ),
                          { day: "numeric", month: "short", year: "numeric" },
                        )}
                      </strong>
                      <small>
                        {formatDepartureTime(reservation.departureTime)}
                      </small>
                    </div>
                  </td>
                  <td>{reservation.seatNumber}</td>
                  <td>
                    {formatFare(
                      Number(reservation.amount),
                      reservation.trip.displayCurrency,
                    )}
                  </td>
                  <td>
                    <span
                      className={
                        reservation.status === "CONFIRMED"
                          ? styles.statusConfirmed
                          : reservation.status === "CANCELLED"
                            ? styles.statusCancelled
                            : styles.statusPending
                      }
                    >
                      {reservation.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
