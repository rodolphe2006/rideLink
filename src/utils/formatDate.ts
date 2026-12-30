import { formatTripDate } from "@/lib/trip-format";

export function formatBookingDate(date: Date) {
  return formatTripDate(date, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatDashboardDate(date: Date) {
  return formatBookingDate(date);
}

export function formatDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
