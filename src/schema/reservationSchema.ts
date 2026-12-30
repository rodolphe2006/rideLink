import { z } from "zod";
import { departureTimeValues } from "@/types/reservations";

export const ticketNameSchema = z
  .string()
  .trim()
  .min(1, "Enter the name that should appear on the ticket.")
  .max(100, "Ticket names must be 100 characters or fewer.")
  .regex(/[\p{L}]/u, "Enter a valid name.");

export const departureDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid departure date.")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return (
      !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === value
    );
  }, "Choose a valid departure date.");

export const departureTimeSchema = z.enum(departureTimeValues);

export const departureScheduleSchema = z.object({
  departureDate: departureDateSchema,
  departureTime: departureTimeSchema,
});

export const createReservationRequestSchema = z.object({
  ticketName: ticketNameSchema,
  tripId: z.string().trim().min(1).max(64),
  seatNumber: z
    .string()
    .trim()
    .regex(/^\d+[ABCD]$/, "Choose a valid seat."),
  departureDate: departureDateSchema,
  departureTime: departureTimeSchema,
});

export type CreateReservationRequest = z.infer<
  typeof createReservationRequestSchema
>;
