import { getConfirmedSeatToday } from "@/repositories/seat.repository";

export async function getReservedSeatTodayService(departureDate: string) {
  if (!departureDate) return;

  const reservations = await getConfirmedSeatToday(departureDate);

  if (reservations <= 0)
    return {
      success: false,
      message: "There is no seats reserved today",
    };
  return {
    success: true,
    count: reservations,
  };
}
