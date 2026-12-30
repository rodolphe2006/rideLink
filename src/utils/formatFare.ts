import type { Trip } from "../types/TripType";

export function formatFare(amount: number, currency: Trip["displayCurrency"]) {
  const formattedAmount = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(amount);

  return currency === "USD"
    ? `$${formattedAmount}`
    : `${formattedAmount} ${currency}`;
}
