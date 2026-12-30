"use client";

import { useId, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { cancelTripAction } from "@/actions/manageTrips.action";
import styles from "../page.module.css";

type Props = {
  tripId: string;
  tripLabel: string;
  disabled: boolean;
};

export default function CancelTripButton({
  tripId,
  tripLabel,
  disabled,
}: Props) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function cancelTrip() {
    setMessage("");
    startTransition(async () => {
      const result = await cancelTripAction({ tripId });
      setMessage(result.message);
      if (result.success) {
        dialogRef.current?.close();
        router.refresh();
      }
    });
  }

  return (
    <div className={styles.tripCardActions}>
      <button
        className={styles.cancelTripButton}
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        disabled={disabled || isPending}
      >
        {disabled ? "Trip cancelled" : "Cancel trip"}
      </button>
      {message && (
        <span className={styles.tripActionMessage} role="status">
          {message}
        </span>
      )}
      <dialog
        className={styles.cancelTripDialog}
        ref={dialogRef}
        aria-labelledby={`${dialogId}-title`}
        aria-describedby={`${dialogId}-description`}
        onCancel={(event) => {
          if (isPending) event.preventDefault();
        }}
      >
        <div className={styles.cancelTripDialogContent}>
          <span className={styles.cancelTripWarningIcon} aria-hidden="true">
            !
          </span>
          <p className={styles.cancelTripEyebrow}>CONFIRM CANCELLATION</p>
          <h2 id={`${dialogId}-title`}>Cancel {tripLabel}?</h2>
          <p id={`${dialogId}-description`}>
            This will make the trip unavailable for booking and mark all
            reservations linked to it as cancelled. This action cannot be
            undone.
          </p>
          {isPending && (
            <p className={styles.tripActionMessage} role="status">
              Cancelling trip and reservations…
            </p>
          )}
          {message && !isPending && (
            <p className={styles.cancelTripError} role="alert">
              {message}
            </p>
          )}
          <div className={styles.cancelTripDialogActions}>
            <button
              className={styles.keepTripButton}
              type="button"
              onClick={() => dialogRef.current?.close()}
              disabled={isPending}
            >
              Keep trip
            </button>
            <button
              className={styles.confirmCancelTripButton}
              type="button"
              onClick={cancelTrip}
              disabled={isPending}
            >
              {isPending ? "Cancelling…" : "Yes, cancel trip"}
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
