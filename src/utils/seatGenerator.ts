const seatPositions = ["A", "B", "AISLE", "C", "D"] as const;
const seatsPerRow = 4;

type SeatPosition = (typeof seatPositions)[number];

export type GeneratedSeat = {
  name: string;
  position: SeatPosition;
};

export function generateSeats(totalSeats: number): GeneratedSeat[][] {
  if (!Number.isInteger(totalSeats) || totalSeats < 0) {
    throw new RangeError("totalSeats must be a non-negative integer.");
  }

  const rows: GeneratedSeat[][] = [];
  const rowCount = Math.ceil(totalSeats / seatsPerRow);

  for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
    let seatIndex = rowIndex * seatsPerRow;
    const row = seatPositions.map((position): GeneratedSeat => {
      if (position === "AISLE") {
        return { name: "AISLE", position };
      }

      const name =
        seatIndex < totalSeats ? `${rowIndex + 1}${position}` : "";
      seatIndex += 1;
      return { name, position };
    });

    rows.push(row);
  }

  return rows;
}
