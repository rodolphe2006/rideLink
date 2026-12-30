import { Decimal } from "@prisma/client/runtime/library";

export type DisplayCurrency = "USD" | "UGX" | "EUR" | "KES" | "RWF";

export type Trip = {
  id: string;
  from: string;
  to: string;
  destinationCountry: string;

  estimatedDuration: number;
  image: string;
  fare: number;
  displayCurrency: DisplayCurrency;
  status: "AVAILABLE" | "FULL" | "CANCELLED";
  availableSeats: number;
  totalSeats: number;
};
