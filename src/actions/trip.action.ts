import { getTripsService } from "@/services/trip.service";

export async function getTripsAction() {
  try {
    const trips = await getTripsService();
    return {
      success: true,
      trips,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
    };
  }
}
