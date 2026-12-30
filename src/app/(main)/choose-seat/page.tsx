import { notFound } from "next/navigation";
import SeatBooking from "./SeatBooking";
import { getReservedSeatNumbersService } from "@/services/reservation.service";
import { getTripService } from "@/services/trip.service";
import { departureScheduleSchema } from "@/schema/reservationSchema";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function ChooseSeats({ searchParams }: Props) {
  const { tripId, departureDate, departureTime } = await searchParams;
  if (typeof tripId !== "string" || !tripId.trim()) {
    notFound();
  }

  const normalizedTripId = tripId.trim();
  const schedule = departureScheduleSchema.safeParse({
    departureDate,
    departureTime,
  });
  const selectedSchedule = schedule.success ? schedule.data : null;

  const [trip, reservedSeatNumbers] = await Promise.all([
    getTripService(normalizedTripId),
    selectedSchedule
      ? getReservedSeatNumbersService(
          normalizedTripId,
          selectedSchedule.departureDate,
          selectedSchedule.departureTime,
        )
      : Promise.resolve([]),
  ]);

  return (
    <SeatBooking
      key={`${selectedSchedule?.departureDate ?? ""}:${selectedSchedule?.departureTime ?? ""}`}
      trip={trip}
      reservedSeatNumbers={reservedSeatNumbers}
      initialDepartureDate={selectedSchedule?.departureDate ?? ""}
      initialDepartureTime={selectedSchedule?.departureTime ?? ""}
    />
  );
}

export default ChooseSeats;
