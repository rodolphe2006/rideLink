import { Prisma } from "@prisma/client";
import {
  getBusiestTrip,
  getReservedSeatCount,
  getReservedSeatCountsByTrip,
} from "@/repositories/reservation.repository";
import {
  cancelTripAndReservations,
  createTrip,
  countTrips,
  getTrip,
  getTrips,
  updateAvailableSeats,
} from "@/repositories/trip.repository";

export async function getTripsService() {
  const [trips, reservationCounts] = await Promise.all([
    getTrips(),
    getReservedSeatCountsByTrip(),
  ]);
  const reservedSeatsByTrip = new Map(
    reservationCounts.map(({ tripId, _count }) => [tripId, _count._all]),
  );

  return trips.map((trip) => ({
    ...trip,
    reservationCount: trip._count.reservations,
    availableSeats: Math.max(
      trip.totalSeats - (reservedSeatsByTrip.get(trip.id) ?? 0),
      0,
    ),
  }));
}

export async function getTripService(id: string) {
  const [tripExist, reservedSeatCount] = await Promise.all([
    getTrip(id),
    getReservedSeatCount(id),
  ]);

  if (!tripExist) {
    throw new Error("This trip does not exist!");
  }

  return {
    ...tripExist,
    availableSeats: Math.max(tripExist.totalSeats - reservedSeatCount, 0),
    fare: Number(tripExist.fare),
  };
}

export async function checkTripAvailabilityService(id: string) {
  const trip = await getTripService(id);
  if (trip.availableSeats <= 0 || trip.status !== "AVAILABLE") {
    return false;
  }
  return true;
}
export async function updateAvailableSeatService(tripId: string) {
  const trip = await getTripService(tripId);
  await updateAvailableSeats(tripId, trip.availableSeats);
  return trip.availableSeats;
}
export async function getBusiestTripService() {
  return getBusiestTrip();
}
export async function countTripsService() {
  return countTrips();
}

export async function createTripService({
  from,
  to,
  destinationCountry,
  estimatedDuration,
  image,
  fare,
  displayCurrency,
  totalSeats,
}: {
  from: string;
  to: string;
  destinationCountry: string;
  estimatedDuration: number;
  image: string;
  fare: number;
  displayCurrency: "USD" | "UGX" | "EUR" | "KES" | "RWF";
  totalSeats: number;
}) {
  return createTrip({
    from,
    to,
    destinationCountry,
    estimatedDuration,
    image,
    fare: new Prisma.Decimal(fare),
    displayCurrency,
    status: "AVAILABLE",
    availableSeats: totalSeats,
    totalSeats,
  });
}

export async function cancelTripService(tripId: string) {
  return cancelTripAndReservations(tripId);
}
