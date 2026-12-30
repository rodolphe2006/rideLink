import { z } from "zod";

export const createTripSchema = z.object({
  from: z.string().trim().min(1, "Enter a departure city."),
  to: z.string().trim().min(1, "Enter a destination city."),
  destinationCountry: z.string().trim().min(1, "Enter the destination country."),
  estimatedDuration: z.coerce
    .number()
    .int()
    .positive("Journey duration must be greater than zero."),
  image: z.string().trim().min(1, "Enter an image URL or path."),
  fare: z.coerce.number().finite().positive("Fare must be greater than zero."),
  displayCurrency: z.enum(["USD", "UGX", "EUR", "KES", "RWF"]),
  totalSeats: z.coerce
    .number()
    .int()
    .positive("Seat capacity must be greater than zero."),
});

export const cancelTripSchema = z.object({
  tripId: z.string().trim().min(1).max(64),
});

export type CreateTripInput = z.infer<typeof createTripSchema>;
