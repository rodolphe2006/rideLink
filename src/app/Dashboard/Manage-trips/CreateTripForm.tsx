"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createTripAction } from "@/actions/manageTrips.action";
import BookingNotification, {
  type BookingNotificationType,
} from "@/components/notification/BookingNotification";
import { createTripSchema } from "@/schema/tripSchema";
import styles from "../page.module.css";

type TripNotification = {
  type: BookingNotificationType;
  title: string;
  message: string;
};

export default function CreateTripForm() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [notification, setNotification] = useState<TripNotification | null>(
    null,
  );
  const [isPending, startTransition] = useTransition();

  function submitTrip(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const result = createTripSchema.safeParse({
      from: formData.get("from"),
      to: formData.get("to"),
      destinationCountry: formData.get("destinationCountry"),
      estimatedDuration: formData.get("estimatedDuration"),
      image: formData.get("image"),
      fare: formData.get("fare"),
      displayCurrency: formData.get("displayCurrency"),
      totalSeats: formData.get("totalSeats"),
    });

    if (!result.success) {
      setNotification({
        type: "error",
        title: "Check the trip details",
        message:
          result.error.issues[0]?.message ?? "Review the required fields.",
      });
      return;
    }

    setNotification({
      type: "pending",
      title: "Creating trip",
      message: "Saving the new route and trip details.",
    });
    startTransition(async () => {
      try {
        const actionResult = await createTripAction(result.data);
        if (!actionResult.success) {
          setNotification({
            type: "error",
            title: "Trip not created",
            message: actionResult.message,
          });
          return;
        }

        setNotification({
          type: "success",
          title: "Trip created",
          message: "The new trip is now available in your trip list.",
        });
        form.reset();
        setIsOpen(false);
        router.refresh();
      } catch (error) {
        setNotification({
          type: "error",
          title: "Trip not created",
          message:
            error instanceof Error
              ? error.message
              : "Something went wrong while creating the trip.",
        });
      }
    });
  }

  return (
    <div className={styles.createTripControl}>
      <button
        className={styles.createTripButton}
        type="button"
        onClick={() => {
          setIsOpen((open) => !open);
          setNotification(null);
        }}
        aria-expanded={isOpen}
        aria-controls="create-trip-form"
      >
        <span aria-hidden="true">{isOpen ? "×" : "+"}</span>
        {isOpen ? "Close form" : "Create new trip"}
      </button>
      {notification && (
        <BookingNotification
          key={`${notification.type}-${notification.title}-${notification.message}`}
          type={notification.type}
          title={notification.title}
          message={notification.message}
        />
      )}
      {isOpen && (
        <form
          className={styles.createTripForm}
          id="create-trip-form"
          onSubmit={submitTrip}
        >
          <div className={styles.tripFormHeader}>
            <div className={styles.tripFormHeaderCopy}>
              <span className={styles.tripFormIcon} aria-hidden="true">
                ↗
              </span>
              <div>
                <p className={styles.panelEyebrow}>NEW ROUTE</p>
                <h2 id="create-trip-title">Trip details</h2>
                <p className={styles.tripFormIntro}>
                  Add the route, journey information, and passenger capacity.
                </p>
              </div>
            </div>
            <span className={styles.tripFormStatus}>Starts available</span>
          </div>
          <fieldset className={styles.tripFormSection}>
            <legend className={styles.tripFormLegend}>
              <span>01</span> Route & journey
            </legend>
            <p className={styles.tripFormSectionIntro}>
              Tell passengers where this trip starts and ends.
            </p>
            <div className={styles.tripFormGrid}>
              <label className={styles.tripFormField}>
                Departure city
                <input
                  name="from"
                  placeholder="e.g. Kampala"
                  required
                  maxLength={100}
                />
              </label>
              <label className={styles.tripFormField}>
                Destination city
                <input
                  name="to"
                  placeholder="e.g. Nairobi"
                  required
                  maxLength={100}
                />
              </label>
              <label className={styles.tripFormField}>
                Destination country
                <input
                  name="destinationCountry"
                  placeholder="e.g. Kenya"
                  required
                  maxLength={100}
                />
              </label>
              <label className={styles.tripFormField}>
                Journey duration
                <span className={styles.tripInputWithSuffix}>
                  <input
                    name="estimatedDuration"
                    type="number"
                    min={1}
                    step={1}
                    placeholder="e.g. 480"
                    required
                  />
                  <span>minutes</span>
                </span>
              </label>
            </div>
          </fieldset>
          <fieldset className={styles.tripFormSection}>
            <legend className={styles.tripFormLegend}>
              <span>02</span> Fare & capacity
            </legend>
            <p className={styles.tripFormSectionIntro}>
              Set the seat price and the coach capacity for this trip.
            </p>
            <div className={styles.tripFormGrid}>
              <label className={styles.tripFormField}>
                Fare per passenger
                <input
                  name="fare"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="e.g. 85000"
                  required
                />
              </label>
              <label className={styles.tripFormField}>
                Currency
                <select name="displayCurrency" defaultValue="UGX">
                  <option value="UGX">UGX — Ugandan shilling</option>
                  <option value="USD">USD — US dollar</option>
                  <option value="EUR">EUR — Euro</option>
                  <option value="KES">KES — Kenyan shilling</option>
                  <option value="RWF">RWF — Rwandan franc</option>
                </select>
              </label>
              <label className={styles.tripFormField}>
                Total seats
                <input
                  name="totalSeats"
                  type="number"
                  min={1}
                  step={1}
                  placeholder="e.g. 44"
                  required
                />
                <small className={styles.tripFormHint}>
                  All seats start as available.
                </small>
              </label>
            </div>
          </fieldset>
          <fieldset className={styles.tripFormSection}>
            <legend className={styles.tripFormLegend}>
              <span>03</span> Trip image
            </legend>
            <p className={styles.tripFormSectionIntro}>
              Add a URL or a path to an image used on the trip card.
            </p>
            <label
              className={`${styles.tripFormField} ${styles.tripFormWideField}`}
            >
              Image URL or path
              <input
                name="image"
                type="text"
                placeholder="https://example.com/coach.jpg or /images/coach.jpg"
                required
              />
            </label>
          </fieldset>
          <div className={styles.tripFormActions}>
            <button
              className={styles.cancelTripButton}
              type="button"
              onClick={() => setIsOpen(false)}
              disabled={isPending}
            >
              Cancel
            </button>
            <button
              className={styles.createTripButton}
              type="submit"
              disabled={isPending}
            >
              {isPending ? "Creating trip…" : "Create trip"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
