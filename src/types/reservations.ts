import { ReservationStatus } from "@prisma/client";

export const departureTimeValues = ["SEVEN_PM", "TEN_PM"] as const;

export type DepartureTime = (typeof departureTimeValues)[number];
export type status=ReservationStatus

type CreateReservationInput = {
  passengerName: string;
  passengerPhone: string;
  seatNumber: string;
  amount: number;
  createdby: string;
  tripId: string;
  departureTime: DepartureTime;
  departureDate: string;
  status:status
};
export default CreateReservationInput;
