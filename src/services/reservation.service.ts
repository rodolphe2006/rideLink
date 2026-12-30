import type { User } from "@prisma/client";
import type { DepartureTime } from "@/types/reservations";
import {
  countReservations,
  createReservation,
  getRecentReservations,
  getReservations,
  getReservedSeatNumbers,
  getRevenueToday,
  RESERVATIONS_PER_PAGE,
} from "@/repositories/reservation.repository";
import { checkSeat } from "@/repositories/seat.repository";
import { getTripService } from "@/services/trip.service";
import { generateSeats } from "@/utils/seatGenerator";

export async function createReservationService({
  ticketName,
  tripId,
  seatNumber,
  user,
  departureDate,
  departureTime,
}: {
  ticketName: string;
  tripId: string;
  seatNumber: string;
  user: Pick<User, "firstName" | "secondName" | "phoneNumber" | "id">;
  departureDate: string;
  departureTime: DepartureTime;
}) {
  const trip = await getTripService(tripId);

  const seatExist = await checkSeat(
    tripId,
    seatNumber,
    departureDate,
    departureTime,
  );

  if (seatExist) {
    throw new Error("That seat has already been booked.");
  }

  return await createReservation({
    passengerName: ticketName,
    passengerPhone: user.phoneNumber,
    seatNumber,
    amount: trip.fare,
    createdby: user.id,
    tripId: trip.id,
    departureDate,
    departureTime,
    status: "CONFIRMED",
  });
}
export async function getReservedSeatNumbersService(
  tripId: string,
  departureDate: string,
  departureTime: DepartureTime,
) {
  const seatNumbers = await getReservedSeatNumbers(
    tripId,
    departureDate,
    departureTime,
  );

  return seatNumbers.map((s) => s.seatNumber);
}

export async function getRevenueTodayService(departureDate: string) {
  if (!departureDate)
    return { succes: false, message: "something went wrong", amount: 0 };

  const revenue = await getRevenueToday(departureDate);
  return {
    succes: true,
    message: "today's revenue has been successfully calculated",
    amount: Number(revenue),
  };
}
export async function getRecentReservationsService() {
  return getRecentReservations();
}
export async function getReservationsService(
  page: number,
  filters: {
    name?: string;
    time?: DepartureTime;
    date?: string;
    tripId?: string;
  },
) {
  if (!Number.isSafeInteger(page) || page < 1) {
    throw new Error("Page must be a positive integer.");
  }
  return getReservations(page, filters);
}

export async function countReservationService(
  name?: string,
  tripId?: string,
  date?: string,
  time?: DepartureTime,
) {
  const count = await countReservations(name, tripId, date, time);

  return Math.max(1, Math.ceil(count / RESERVATIONS_PER_PAGE));
}
