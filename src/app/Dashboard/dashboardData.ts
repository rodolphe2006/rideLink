export const departures = [
  {
    time: "08:15",
    from: "Kampala",
    to: "Nairobi",
    coach: "RL · 042",
    seats: "38 / 44",
    status: "Boarding",
  },
  {
    time: "09:30",
    from: "Kampala",
    to: "Kigali",
    coach: "RL · 018",
    seats: "31 / 40",
    status: "On time",
  },
  {
    time: "11:00",
    from: "Kampala",
    to: "Goma",
    coach: "RL · 027",
    seats: "26 / 36",
    status: "On time",
  },
  {
    time: "13:45",
    from: "Kigali",
    to: "Kampala",
    coach: "RL · 033",
    seats: "22 / 40",
    status: "Preparing",
  },
];

export const reservations = [
  {
    initials: "AN",
    name: "Amina Nansubuga",
    reference: "RL-20481",
    route: "Kampala → Nairobi",
    seat: "4B",
    amount: "UGX 85,000",
    status: "Confirmed",
  },
  {
    initials: "DK",
    name: "Daniel Kato",
    reference: "RL-20480",
    route: "Kampala → Kigali",
    seat: "7A",
    amount: "UGX 72,000",
    status: "Confirmed",
  },
  {
    initials: "GM",
    name: "Grace Mutesi",
    reference: "RL-20479",
    route: "Kampala → Goma",
    seat: "2D",
    amount: "UGX 64,000",
    status: "Pending",
  },
  {
    initials: "JM",
    name: "James Mukasa",
    reference: "RL-20478",
    route: "Kampala → Nairobi",
    seat: "9C",
    amount: "UGX 85,000",
    status: "Confirmed",
  },
];

export const fleet = [
  {
    coach: "RL · 042",
    route: "Kampala — Nairobi",
    health: 94,
    state: "On route",
    nextService: "18 days",
  },
  {
    coach: "RL · 018",
    route: "Kampala — Kigali",
    health: 88,
    state: "Boarding",
    nextService: "6 days",
  },
  {
    coach: "RL · 027",
    route: "Kampala — Goma",
    health: 76,
    state: "Ready",
    nextService: "2 days",
  },
  {
    coach: "RL · 033",
    route: "Kigali — Kampala",
    health: 91,
    state: "Preparing",
    nextService: "24 days",
  },
];
