import prisma from "@/lib/prisma";
import type { DepartureTime } from "@/types/reservations";
import { ReservationStatus } from "@prisma/client";

export async function checkSeat(
  tripId: string,
  seatNumber: string,
  departureDate: string,
  departureTime: DepartureTime,
) {
  return await prisma.reservation.findFirst({
    where: {
      tripId,
      seatNumber,
      departureDate,
      departureTime,
      status: {
        not: "CANCELLED",
      },
    },
  });
}

export async function getConfirmedSeatToday(departureDate: string) {
  return prisma.reservation.count({
    where: { departureDate, status: { not: ReservationStatus.CANCELLED } },
  });
}
