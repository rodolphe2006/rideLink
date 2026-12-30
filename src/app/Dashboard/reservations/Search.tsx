"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import styles from "./search.module.css";

interface Props {
  initialValue: string;
  trips: {
    id: string;
    from: string;
    to: string;
  }[];
}
const trips = [
  {
    id: "trip-1",
    from: "Kampala",
    to: "Goma",
  },
  {
    id: "trip-2",
    from: "Kampala",
    to: "Kigali",
  },
  {
    id: "trip-3",
    from: "Kampala",
    to: "Nairobi",
  },
];

export default function Search({ initialValue, trips }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    params.set("page", "1");

    router.push(`?${params.toString()}`);
  };

  const handleSearch = useDebouncedCallback((value: string) => {
    updateFilter("search", value);
  }, 300);

  return (
    <div className={styles.filters}>
      <input
        placeholder="Search passenger..."
        defaultValue={initialValue}
        onChange={(e) => handleSearch(e.target.value)}
      />

      <select onChange={(e) => updateFilter("tripId", e.target.value)}>
        <option value="">All trips</option>

        {trips.map((trip) => (
          <option key={trip.id} value={trip.id}>
            {trip.from} → {trip.to}
          </option>
        ))}
      </select>

      <input
        type="date"
        onChange={(e) => updateFilter("date", e.target.value)}
      />

      <select onChange={(e) => updateFilter("time", e.target.value)}>
        <option value="">All times</option>

        <option value="SEVEN_PM">7:00 PM</option>

        <option value="TEN_PM">10:00 PM</option>
      </select>
    </div>
  );
}
