"use client";

import styles from "./seat.module.css";

type SeatProps = {
  name: string;
  status: "AVAILABLE" | "BOOKED" | "SELECTED";
  onSelect: (seatName: string) => void;
  selectionDisabled?: boolean;
};

function Seat({
  name,
  status,
  onSelect,
  selectionDisabled = false,
}: SeatProps) {
  const isBooked = status === "BOOKED";
  const isSelected = status === "SELECTED";
  const isDisabled = isBooked || selectionDisabled;
  const statusLabel = isBooked
    ? "unavailable"
    : isSelected
      ? "selected"
      : "available";

  return (
    <button
      className={`${styles.seat} ${isBooked ? styles.booked : ""} ${isSelected ? styles.selected : ""}`}
      type="button"
      disabled={isDisabled}
      aria-label={`Seat ${name}, ${statusLabel}`}
      aria-pressed={isSelected}
      onClick={() => onSelect(name)}
    >
      <span className={styles.seatBack}>
        <span className={styles.seatNumber}>{name}</span>
      </span>
      <span className={styles.seatBase} aria-hidden="true" />
    </button>
  );
}

export default Seat;
