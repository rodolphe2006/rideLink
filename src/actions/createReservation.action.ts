"use server";

import { getCurrentUser } from "@/services/auth.service";
import { createReservationService } from "@/services/reservation.service";
import {
  createReservationRequestSchema,
  type CreateReservationRequest,
} from "@/schema/reservationSchema";
import { updateAvailableSeatService } from "@/services/trip.service";
import { ReservationStatus } from "@prisma/client";

export async function createReservationAction(input: CreateReservationRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, message: "Sign in before booking a seat." };
    }

    const result = createReservationRequestSchema.safeParse(input);
    if (!result.success) {
      return {
        success: false,
        message:
          result.error.issues[0]?.message ?? "Check your reservation details.",
      };
    }

    const reservation = await createReservationService({
      ...result.data,
      user,
    });

    const remainingSeats = await updateAvailableSeatService(reservation.tripId);

    return {
      success: true,
      message: "Reservation created successfully.",
      remainingSeats,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Something went wrong",
    };
  }
}
