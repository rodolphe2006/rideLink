import prisma from "@/lib/prisma";
import { Prisma, ReservationStatus, TripStatus } from "@prisma/client";

export async function createTrip(data: Prisma.TripCreateInput) {
  return prisma.trip.create({ data });
}
export async function getTrips() {
  return prisma.trip.findMany({
    include: { _count: { select: { reservations: true } } },
  });
}
export async function countTrips() {
  return prisma.trip.count();
}
export async function getTrip(id: string) {
  return prisma.trip.findUnique({ where: { id } });
}
export async function updateAvailableSeats(
  tripId: string,
  availableSeats: number,
) {
  return await prisma.trip.update({
    where: { id: tripId },
    data: { availableSeats },
  });
}

export async function cancelTripAndReservations(tripId: string) {
  return prisma.$transaction(async (transaction) => {
    const trip = await transaction.trip.update({
      where: { id: tripId },
      data: { status: TripStatus.CANCELLED },
      select: { id: true },
    });
    const cancelledReservations = await transaction.reservation.updateMany({
      where: {
        tripId,
        status: { not: ReservationStatus.CANCELLED },
      },
      data: { status: ReservationStatus.CANCELLED },
    });

    return {
      tripId: trip.id,
      cancelledReservations: cancelledReservations.count,
    };
  })}
