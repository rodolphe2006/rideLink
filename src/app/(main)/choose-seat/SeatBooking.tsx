"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Trip } from "../../../types/TripType";
import { formatTripDuration } from "@/lib/trip-format";
import Seat from "../../../components/seats/Seat";
import Bus from "./Bus";
import { formatFare } from "../../../utils/formatFare";
import { generateSeats } from "../../../utils/seatGenerator";
import styles from "./seatBooking.module.css";
import { createReservationAction } from "@/actions/createReservation.action";
import BookingNotification from "@/components/notification/BookingNotification";
import { ticketNameSchema } from "@/schema/reservationSchema";
import type { DepartureTime } from "@/types/reservations";

type ReservationNotification = {
  type: "success" | "error";
  title: string;
  message: string;
};

type Props = {
  trip: Trip;
  reservedSeatNumbers: string[];
  initialDepartureDate: string;
  initialDepartureTime: DepartureTime | "";
};

function formatDepartureDate(
  value: string,
  options: Intl.DateTimeFormatOptions,
) {
  return new Date(`${value}T12:00:00`).toLocaleDateString(undefined, options);
}

function formatDepartureTime(value: DepartureTime | "") {
  if (value === "SEVEN_PM") {
    return "7:00 PM";
  }
  if (value === "TEN_PM") {
    return "10:00 PM";
  }
  return "";
}

function SeatBooking({
  trip,
  reservedSeatNumbers,
  initialDepartureDate,
  initialDepartureTime,
}: Props) {
  const router = useRouter();
  const [departureDate, setDepartureDate] = useState(initialDepartureDate);
  const [departureTime, setDepartureTime] =
    useState<DepartureTime | "">(initialDepartureTime);
  const [departureError, setDepartureError] = useState("");
  const [departureConfirmed, setDepartureConfirmed] = useState(
    Boolean(initialDepartureDate && initialDepartureTime),
  );
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);
  const [ticketName, setTicketName] = useState("");
  const [ticketNameError, setTicketNameError] = useState("");
  const [seatLimitMessage, setSeatLimitMessage] = useState("");
  const [paymentPreviewOpen, setPaymentPreviewOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [notification, setNotification] =
    useState<ReservationNotification | null>(null);

  const seatRows = generateSeats(trip.totalSeats);
  const seatNames = new Set(
    seatRows.flatMap((row) =>
      row
        .filter((seat) => seat.name && seat.name !== "AISLE")
        .map((seat) => seat.name),
    ),
  );
  const bookedSeats = new Set(
    reservedSeatNumbers.filter((seatName) => seatNames.has(seatName)),
  );
  const availableSeats = Math.max(seatNames.size - bookedSeats.size, 0);
  const farePerSeat = formatFare(trip.fare, trip.displayCurrency);
  const totalFare = selectedSeat ? trip.fare : 0;
  const formattedTotal = formatFare(totalFare, trip.displayCurrency);

  function continueToSeats(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!departureDate || !departureTime) {
      setDepartureError("Choose both a departure date and a departure time.");
      return;
    }

    const selectedDate = new Date(`${departureDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(selectedDate.getTime()) || selectedDate < today) {
      setDepartureError("Choose today or a future departure date.");
      return;
    }

    if (departureTime !== "SEVEN_PM" && departureTime !== "TEN_PM") {
      setDepartureError("Choose either 7:00 PM or 10:00 PM.");
      return;
    }

    setDepartureError("");
    if (
      departureDate === initialDepartureDate &&
      departureTime === initialDepartureTime
    ) {
      setDepartureConfirmed(true);
      return;
    }

    const query = new URLSearchParams({
      tripId: trip.id,
      departureDate,
      departureTime,
    });
    startTransition(() => {
      router.replace(`/choose-seat?${query.toString()}`);
    });
  }

  function changeDeparture() {
    setDepartureConfirmed(false);
    setSelectedSeat(null);
    setPaymentPreviewOpen(false);
    setSeatLimitMessage("");
  }

  function continueToPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = ticketNameSchema.safeParse(ticketName);
    if (!result.success) {
      setTicketNameError(
        result.error.issues[0]?.message ?? "Enter a valid ticket name.",
      );
      return;
    }

    setTicketName(result.data);
    setTicketNameError("");
    setPaymentPreviewOpen(true);
  }

  const toggleSeat = (seatName: string) => {
    if (isPending) {
      return;
    }

    setSeatLimitMessage("");
    if (selectedSeat === seatName) {
      setSelectedSeat(null);
      return;
    }

    if (selectedSeat !== null) {
      setSeatLimitMessage(
        "You can book only one seat per trip. Remove your current selection first.",
      );
      return;
    }

    if (availableSeats <= 0) {
      setSeatLimitMessage("No seats are available on this trip.");
      return;
    }

    setSelectedSeat(seatName);
  };

  async function reserve() {
    if (selectedSeat === null) {
      setPaymentPreviewOpen(false);
      setSeatLimitMessage("Choose a seat before confirming your reservation.");
      return;
    }
    const ticketNameResult = ticketNameSchema.safeParse(ticketName);
    if (!ticketNameResult.success) {
      setPaymentPreviewOpen(false);
      setTicketNameError(
        ticketNameResult.error.issues[0]?.message ??
          "Enter a valid ticket name.",
      );
      return;
    }
    if (isPending) {
      return;
    }

    const seatToReserve = selectedSeat;

    setNotification(null);
    if (
      !departureDate ||
      (departureTime !== "SEVEN_PM" && departureTime !== "TEN_PM")
    ) {
      setPaymentPreviewOpen(false);
      setDepartureConfirmed(false);
      setDepartureError("Choose both a departure date and a departure time.");
      return;
    }

    startTransition(async () => {
      try {
        const result = await createReservationAction({
          ticketName: ticketNameResult.data,
          tripId: trip.id,
          seatNumber: seatToReserve,
          departureDate,
          departureTime,
        });

        if (!result.success) {
          setNotification({
            type: "error",
            title: "We couldn’t complete your booking",
            message: result.message,
          });
          return;
        }
        router.push("/booking?booking=confirmed");
      } catch (error) {
        setNotification({
          type: "error",
          title: "Something went wrong",
          message:
            error instanceof Error
              ? error.message
              : "Please try again in a moment.",
        });
      }
    });
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Link className={styles.backLink} href={`/trip/${trip.id}`}>
          <span aria-hidden="true">←</span> Trip details
        </Link>

        <header className={styles.pageHeader}>
          <div>
            <p className={styles.eyebrow}>BOOK YOUR JOURNEY</p>
            <h1>
              {departureConfirmed ? "Choose your seat" : "Plan your departure"}
            </h1>
            <p className={styles.intro}>
              {departureConfirmed
                ? "Select one seat. Your total updates as you choose."
                : "Choose your departure date and time before selecting a seat."}
            </p>
          </div>
          {departureConfirmed ? (
            <p className={styles.availability} role="status">
              <span aria-hidden="true" />
              {availableSeats} seats available
            </p>
          ) : (
            <p className={styles.stepBadge}>
              STEP 1 <span>/</span> 2 · DEPARTURE
            </p>
          )}
        </header>

        <section className={styles.routeCard} aria-label="Trip details">
          <div className={styles.routeCities}>
            <div>
              <span>FROM</span>
              <strong>{trip.from}</strong>
            </div>
            <span className={styles.routeArrow} aria-hidden="true">
              →
            </span>
            <div>
              <span>TO</span>
              <strong>{trip.to}</strong>
            </div>
          </div>
          <div className={styles.routeMeta}>
            <span>{trip.destinationCountry}</span>
            <span>{formatTripDuration(trip.estimatedDuration)}</span>
          </div>
          <p className={styles.routeFare}>
            {farePerSeat} <span>per seat</span>
          </p>
        </section>

        <section
          className={styles.departureCard}
          aria-labelledby="departure-selection-title"
        >
          {departureConfirmed ? (
            <div className={styles.departureConfirmation} role="status">
              <div>
                <span className={styles.departureStep}>DEPARTURE SELECTED</span>
                <h2 id="departure-selection-title">
                  {formatDepartureDate(departureDate, {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                  <span aria-hidden="true"> · </span>
                  {formatDepartureTime(departureTime)}
                </h2>
                <p>Your selected departure is ready. Now choose a seat.</p>
              </div>
              <button
                className={styles.changeDepartureButton}
                type="button"
                onClick={changeDeparture}
                disabled={isPending}
              >
                Change departure
              </button>
            </div>
          ) : (
            <form
              className={styles.departureForm}
              onSubmit={continueToSeats}
              noValidate
            >
              <div className={styles.departureFormHeading}>
                <div>
                  <span className={styles.departureStep}>STEP 1 OF 2</span>
                  <h2 id="departure-selection-title">
                    When would you like to travel?
                  </h2>
                </div>
                <p>
                  Pick a date and an evening departure to see available seats.
                </p>
              </div>
              <div className={styles.departureFields}>
                <label
                  className={styles.departureField}
                  htmlFor="departure-date"
                >
                  <span>Departure date</span>
                  <input
                    id="departure-date"
                    name="departureDate"
                    type="date"
                    value={departureDate}
                    onChange={(event) => {
                      setDepartureDate(event.target.value);
                      setDepartureError("");
                    }}
                    required
                    disabled={isPending}
                    aria-invalid={Boolean(departureError)}
                  />
                </label>
                <label
                  className={styles.departureField}
                  htmlFor="departure-time"
                >
                  <span>Departure time</span>
                  <select
                    id="departure-time"
                    name="departureTime"
                    value={departureTime}
                    onChange={(event) => {
                      const value = event.target.value;
                      setDepartureTime(
                        value === "SEVEN_PM" || value === "TEN_PM" ? value : "",
                      );
                      setDepartureError("");
                    }}
                    required
                    disabled={isPending}
                    aria-invalid={Boolean(departureError)}
                  >
                    <option value="" disabled>
                      Select a departure time
                    </option>
                    <option value="SEVEN_PM">7:00 PM</option>
                    <option value="TEN_PM">10:00 PM</option>
                  </select>
                  <small>Choose 7:00 PM or 10:00 PM.</small>
                </label>
              </div>
              {departureError && (
                <p className={styles.departureError} role="alert">
                  {departureError}
                </p>
              )}
              <button
                className={styles.scheduleButton}
                type="submit"
                disabled={isPending}
              >
                Continue to choose a seat <span aria-hidden="true">→</span>
              </button>
            </form>
          )}
        </section>

        {departureConfirmed && (
          <div className={styles.bookingLayout}>
            <section
              className={styles.seatCard}
              aria-labelledby="seat-map-title"
            >
              <div className={styles.seatCardHeader}>
                <div>
                  <h2 id="seat-map-title">Select a seat on the bus</h2>
                  <p>Front of the bus is at the top</p>
                </div>
                <div className={styles.legend} aria-label="Seat key">
                  <span>
                    <i className={styles.legendAvailable} /> Available
                  </span>
                  <span>
                    <i className={styles.legendSelected} /> Selected
                  </span>
                  <span>
                    <i className={styles.legendBooked} /> Unavailable
                  </span>
                </div>
              </div>

              <Bus>
                <div
                  className={styles.seatMap}
                  role="group"
                  aria-label="Bus seat map"
                >
                  {seatRows.map((rowSeats, rowIndex) => (
                    <div className={styles.seatRow} key={`row-${rowIndex + 1}`}>
                      {rowSeats.map((seat) => {
                        if (seat.name === "AISLE") {
                          return (
                            <span
                              className={styles.aisle}
                              aria-hidden="true"
                              key={seat.position}
                            />
                          );
                        }

                        if (!seat.name) {
                          return (
                            <span
                              className={styles.emptySeat}
                              aria-hidden="true"
                              key={seat.position}
                            />
                          );
                        }

                        const status = bookedSeats.has(seat.name)
                          ? "BOOKED"
                          : selectedSeat === seat.name
                            ? "SELECTED"
                            : "AVAILABLE";

                        return (
                          <Seat
                            key={seat.name}
                            name={seat.name}
                            status={status}
                            onSelect={toggleSeat}
                            selectionDisabled={isPending}
                          />
                        );
                      })}
                      <span className={styles.rowNumber}>{rowIndex + 1}</span>
                    </div>
                  ))}
                </div>
              </Bus>

              <p className={styles.seatMapNote}>
                Seat availability is confirmed when your booking is completed.
              </p>
              {seatLimitMessage && (
                <p className={styles.seatLimitMessage} role="status">
                  {seatLimitMessage}
                </p>
              )}
            </section>

            <aside
              className={styles.summaryCard}
              aria-labelledby="summary-title"
            >
              <p className={styles.eyebrow}>YOUR BOOKING</p>
              <h2 id="summary-title">Trip summary</h2>

              <div className={styles.summaryRoute}>
                <strong>{trip.from}</strong>
                <span aria-hidden="true">→</span>
                <strong>{trip.to}</strong>
              </div>
              <p className={styles.summaryDate}>
                {formatDepartureDate(departureDate, {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}{" "}
                · {formatDepartureTime(departureTime)}
              </p>

              <div className={styles.selectedSeatList}>
                <span>
                  Selected seat <strong>{selectedSeat ?? "(none yet)"}</strong>
                </span>
                {selectedSeat !== null ? (
                  <div className={styles.seatChips}>
                    <button
                      className={styles.seatChip}
                      type="button"
                      onClick={() => toggleSeat(selectedSeat)}
                      disabled={isPending}
                      aria-label={`Remove seat ${selectedSeat}`}
                    >
                      {selectedSeat} <span aria-hidden="true">×</span>
                    </button>
                  </div>
                ) : (
                  <p className={styles.selectPrompt}>
                    Tap an available seat on the bus to add it.
                  </p>
                )}
              </div>

              <form
                className={styles.ticketForm}
                onSubmit={continueToPayment}
                noValidate
              >
                <div className={styles.ticketNameField}>
                  <label htmlFor="ticket-name">Name on ticket</label>
                  <input
                    id="ticket-name"
                    name="ticketName"
                    type="text"
                    value={ticketName}
                    onChange={(event) => {
                      setTicketName(event.target.value);
                      if (ticketNameError) {
                        setTicketNameError("");
                      }
                    }}
                    autoComplete="name"
                    maxLength={100}
                    required
                    disabled={isPending}
                    aria-invalid={Boolean(ticketNameError)}
                    aria-describedby={
                      ticketNameError
                        ? "ticket-name-hint ticket-name-error"
                        : "ticket-name-hint"
                    }
                  />
                  <span id="ticket-name-hint">
                    Enter the passenger name exactly as it should be printed.
                  </span>
                  {ticketNameError && (
                    <span
                      className={styles.ticketNameError}
                      id="ticket-name-error"
                      role="alert"
                    >
                      {ticketNameError}
                    </span>
                  )}
                </div>

                <div className={styles.priceBreakdown}>
                  <div>
                    <span>Seat fare</span>
                    <strong>{formattedTotal}</strong>
                  </div>
                </div>

                <div className={styles.totalPrice}>
                  <span>Total</span>
                  <strong>{formattedTotal}</strong>
                </div>

                <button
                  className={styles.paymentButton}
                  type="submit"
                  disabled={selectedSeat === null || isPending}
                >
                  Continue with payment <span aria-hidden="true">→</span>
                </button>
              </form>
              <p className={styles.paymentNote}>
                You won’t be charged until you confirm payment.
              </p>
            </aside>
          </div>
        )}
      </div>

      {paymentPreviewOpen && (
        <div className={styles.modalBackdrop}>
          <section
            className={styles.paymentPreview}
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-title"
          >
            <button
              className={styles.closeButton}
              type="button"
              onClick={() => setPaymentPreviewOpen(false)}
              disabled={isPending}
              aria-label="Close payment preview"
            >
              ×
            </button>
            <p className={styles.eyebrow}>BOOKING SUMMARY</p>
            <h2 id="payment-title">You’re almost there</h2>
            <p>
              Seat {selectedSeat} for {trip.from} to {trip.to}
            </p>
            <p className={styles.ticketNamePreview}>
              Departure:{" "}
              {formatDepartureDate(departureDate, {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}{" "}
              · {formatDepartureTime(departureTime)}
            </p>
            <p className={styles.ticketNamePreview}>
              Ticket name: <strong>{ticketName}</strong>
            </p>
            <div className={styles.paymentTotal}>
              <span>Total to pay</span>
              <strong>{formattedTotal}</strong>
            </div>
            <p className={styles.gatewayNote}>
              You’re about to complete your payment. Please review your
              reservation details before proceeding.
            </p>
            <button
              className={styles.paymentButton}
              type="button"
              onClick={reserve}
              disabled={isPending || selectedSeat === null}
              aria-busy={isPending}
            >
              {isPending ? "Reserving seat..." : "Confirm booking"}
            </button>
          </section>
        </div>
      )}

      {isPending && selectedSeat !== null && (
        <BookingNotification
          type="pending"
          title="Booking in progress"
          message={`Confirming seat ${selectedSeat} for ${trip.from} to ${trip.to}.`}
        />
      )}
      {notification && (
        <BookingNotification
          key={`${notification.type}-${notification.title}`}
          type={notification.type}
          title={notification.title}
          message={notification.message}
        />
      )}
    </main>
  );
}

export default SeatBooking;
