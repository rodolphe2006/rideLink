export function formatTripDate(date: Date, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en", {
    ...options,
    timeZone: "UTC",
  }).format(date);
}

export function formatTripTime(date: Date) {
  return formatTripDate(date, { hour: "2-digit", minute: "2-digit" });
}

export function formatTripDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) return `${hours} hours`;
  if (hours === 0) return `${remainingMinutes} minutes`;
  return `${hours} hours ${remainingMinutes} minutes`;
}
