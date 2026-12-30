import { PrismaClient, type Prisma } from "@prisma/client";

const prisma = new PrismaClient();

const trips: Prisma.TripCreateInput[] = [
  {
    from: "Kampala",
    to: "Nairobi",
    destinationCountry: "Kenya",
    estimatedDuration: 720,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
    fare: 85000,
    displayCurrency: "UGX",
    status: "FULL",
    availableSeats: 0,
    totalSeats: 35,
  },
  {
    from: "Kampala",
    to: "Kigali",
    destinationCountry: "Rwanda",
    estimatedDuration: 540,
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80",
    fare: 72000,
    displayCurrency: "UGX",
    status: "FULL",
    availableSeats: 0,
    totalSeats: 35,
  },
  {
    from: "Kampala",
    to: "Goma",
    destinationCountry: "Democratic Republic of the Congo",
    estimatedDuration: 660,
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=80",
    fare: 64000,
    displayCurrency: "UGX",
    status: "FULL",
    availableSeats: 0,
    totalSeats: 35,
  },
  {
    from: "Kigali",
    to: "Kampala",
    destinationCountry: "Uganda",
    estimatedDuration: 540,
    image:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=80",
    fare: 72000,
    displayCurrency: "UGX",
    status: "FULL",
    availableSeats: 0,
    totalSeats: 35,
  },
];

async function main() {
  for (const trip of trips) {
    const existingTrip = await prisma.trip.findFirst({
      where: {
        from: trip.from,
        to: trip.to,
        destinationCountry: trip.destinationCountry,
      },
      select: { id: true },
    });

    if (existingTrip) {
      await prisma.trip.update({
        where: { id: existingTrip.id },
        data: trip,
      });
    } else {
      await prisma.trip.create({ data: trip });
    }
  }

  console.log(`Seeded ${trips.length} trips.`);
}

main()
  .catch((error: unknown) => {
    console.error("Trip seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
