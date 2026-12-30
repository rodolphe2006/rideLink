import styles from "../page.module.css";
import RecentReservationsTable from "../RecentReservationsTable";
import { getReservationsAction } from "@/actions/getReservations";
import Pagination from "./Pagination";
import { countReservationService } from "@/services/reservation.service";
import Search from "./Search";
import { getTripsAction } from "@/actions/trip.action";
import { DepartureTime } from "@prisma/client";
export const instant = false;
async function ReservationsPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string | string[];
    search?: string | string[];
    tripId?: string | string[];
    date?: string | string[];
    time?: string | string[];
  }>;
}) {
  const { page, search, tripId, date, time } = await searchParams;

  const requestedPageValue = Array.isArray(page) ? page[0] : page;

  const searchValue = Array.isArray(search) ? search[0] : search;
  const searchTerm = searchValue?.trim() || undefined;

  const tripValue = Array.isArray(tripId) ? tripId[0] : tripId;
  const tripFilter = tripValue || undefined;

  const dateValue = Array.isArray(date) ? date[0] : date;
  const dateFilter = dateValue || undefined;

  const timeValue = Array.isArray(time) ? time[0] : time;
  const timeFilter = timeValue as "SEVEN_PM" | "TEN_PM";

  const requestedPage = Number(requestedPageValue);

  const normalizedPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  const totalPages = await countReservationService(
    searchTerm,
    tripFilter,
    dateFilter,
    timeFilter,
  );

  const currentPage = Math.min(normalizedPage, totalPages);

  const reservations = await getReservationsAction(currentPage, {
    name: searchTerm,
    tripId: tripFilter,
    date: dateFilter,
    time: timeFilter,
  });
  const { trips } = await getTripsAction();
  const tripOptions =
    trips?.map((trip) => ({
      id: trip.id,
      from: trip.from,
      to: trip.to,
    })) ?? [];

  return (
    <main className={styles.sectionPage} data-dashboard-page="reservations">
      <Search initialValue={searchTerm ?? ""} trips={tripOptions} />
      <RecentReservationsTable reservations={reservations} />
      <Pagination
        page={currentPage}
        totalPages={totalPages}
        search={searchTerm}
      />
    </main>
  );
}

export default ReservationsPage;
