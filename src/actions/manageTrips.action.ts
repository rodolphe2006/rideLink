"use server";

import { getCurrentUser } from "@/services/auth.service";
import {
  cancelTripService,
  createTripService,
} from "@/services/trip.service";
import {
  cancelTripSchema,
  createTripSchema,
  type CreateTripInput,
} from "@/schema/tripSchema";

async function getAdmin() {
  const user = await getCurrentUser();
  return user?.role === "ADMIN";
}

export async function createTripAction(input: CreateTripInput) {
  
  try {
    if (!(await getAdmin())) {
      return { success: false, message: "Only administrators can create trips." };
    }

    const result = createTripSchema.safeParse(input);
    if (!result.success) {
      return {
        success: false,
        message: result.error.issues[0]?.message ?? "Check the trip details.",
      };
    }

    await createTripService(result.data);
    return { success: true, message: "Trip created." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Could not create trip.",
    };
  }
}

export async function cancelTripAction(input: { tripId: string }) {
  try {
    if (!(await getAdmin())) {
      return { success: false, message: "Only administrators can cancel trips." };
    }

    const result = cancelTripSchema.safeParse(input);
    if (!result.success) {
      return { success: false, message: "Choose a valid trip to cancel." };
    }

    const cancellation = await cancelTripService(result.data.tripId);
    return {
      success: true,
      message: `Trip cancelled. ${cancellation.cancelledReservations} reservation(s) were cancelled.`,
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Could not cancel trip.",
    };
  }
}




