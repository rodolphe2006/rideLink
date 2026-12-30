"use client";

import { useEffect, useState } from "react";
import styles from "./bookingNotification.module.css";

export type BookingNotificationType = "pending" | "success" | "error";

type Props = {
  type: BookingNotificationType;
  title: string;
  message: string;
};

function BookingNotification({ type, title, message }: Props) {
  const [visible, setVisible] = useState(true);
  const icon = type === "success" ? "✓" : type === "error" ? "!" : "";

  useEffect(() => {
    if (type === "pending") {
      return;
    }

    const timeoutId = window.setTimeout(
      () => setVisible(false),
      type === "success" ? 6000 : 8000,
    );
    return () => window.clearTimeout(timeoutId);
  }, [type]);

  if (!visible) {
    return null;
  }

  return (
    <div
      className={`${styles.notification} ${styles[type]}`}
      role={type === "error" ? "alert" : "status"}
      aria-live={type === "error" ? "assertive" : "polite"}
    >
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      <div className={styles.copy}>
        <strong>{title}</strong>
        <p>{message}</p>
      </div>
      {type !== "pending" && (
        <button
          className={styles.dismiss}
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss notification"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default BookingNotification;
