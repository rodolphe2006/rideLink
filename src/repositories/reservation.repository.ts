import prisma from "@/lib/prisma";
import type CreateReservationInput from "@/types/reservations";
import type { DepartureTime } from "@/types/reservations";
import { Prisma, ReservationStatus } from "@prisma/client";

export const RESERVATIONS_PER_PAGE = 10;

export async function createReservation(data: CreateReservationInput) {
  return await prisma.reservation.create({
    data: {
      ...data,
      amount: new Prisma.Decimal(data.amount),
    },
  });
}
export async function updateReservationStatus(reservationId: string) {
  return await prisma.reservation.update({
    where: { id: reservationId },
    data: { status: "CONFIRMED" },
  });
}
export async function getReservedSeatNumbers(
  tripId: string,
  departureDate: string,
  departureTime: DepartureTime,
) {
  const seatNumbers = await prisma.reservation.findMany({
    where: {
      tripId,
      status: { not: "CANCELLED" },
      departureTime,
      departureDate,
    },
    select: { seatNumber: true },
  });
  return seatNumbers;
}

export async function getReservedSeatCountsByTrip() {
  return prisma.reservation.groupBy({
    by: ["tripId"],
    where: { status: { not: "CANCELLED" } },
    _count: { _all: true },
  });
}

export async function getReservedSeatCount(tripId: string) {
  return prisma.reservation.count({
    where: { tripId, status: { not: "CANCELLED" } },
  });
}

export async function getBusiestTrip() {
  return await prisma.trip.findFirst({
    orderBy: {
      reservations: {
        _count: "desc",
      },
    },
    include: {
      _count: {
        select: {
          reservations: true,
        },
      },
    },
  });
}

export async function getRevenueToday(departureDate: string) {
  const result = await prisma.reservation.aggregate({
    _sum: { amount: true },
    where: { departureDate, status: { not: ReservationStatus.CANCELLED } },
  });

  return result._sum.amount ?? 0;
}
export async function getRecentReservations() {
  return await prisma.reservation.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
    select: {
      id: true,
      passengerName: true,
      seatNumber: true,
      amount: true,
      status: true,
      createdAt: true,
      departureDate: true,
      departureTime: true,
      trip: {
        select: {
          from: true,
          to: true,
          displayCurrency: true,
        },
      },
    },
  });
}
export async function getReservations(
  page: number,
  filters: {
    name?: string;
    time?: DepartureTime;
    date?: string;
    tripId?: string;
  },
) {
  return prisma.reservation.findMany({
    skip: (page - 1) * RESERVATIONS_PER_PAGE,
    take: RESERVATIONS_PER_PAGE,

    where: {
      passengerName: filters.name
        ? {
            contains: filters.name,
          }
        : undefined,

      tripId: filters.tripId || undefined,

      departureDate: filters.date || undefined,

      departureTime: filters.time || undefined,
    },

    orderBy: {
      createdAt: "desc",
    },

    select: {
      id: true,
      passengerName: true,
      seatNumber: true,
      amount: true,
      status: true,
      createdAt: true,
      departureDate: true,
      departureTime: true,

      trip: {
        select: {
          from: true,
          to: true,
          displayCurrency: true,
        },
      },
    },
  });
}
export async function countReservations(
  name?: string,
  tripId?: string,
  date?: string,
  time?: DepartureTime,
) {
  return prisma.reservation.count({
    where: {
      passengerName: name
        ? {
            contains: name,
          }
        : undefined,

      tripId: tripId || undefined,

      departureDate: date || undefined,

      departureTime: time || undefined,
    },
  });
}
