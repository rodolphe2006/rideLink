"use server";

import {
  getRecentReservationsService,
  getReservationsService,
} from "@/services/reservation.service";
import { DepartureTime } from "@prisma/client";

export async function getRecentReservationsAction() {
  return await getRecentReservationsService();
}
export async function getReservationsAction(
  page: number,
  filters:{  name?: string,
    time?: DepartureTime,
    date?: string,
    tripId?: string,}

) {
  return await getReservationsService(page, filters);
}
