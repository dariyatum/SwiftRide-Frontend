// Mock data. Replace with a fetch() to your Spring Boot API later.
export type Status = "Confirmed" | "Pending" | "Cancelled";

export type Booking = {
  id: string;
  ref: string;
  customer: string;
  email: string;
  phone: string;
  from: string;
  to: string;
  date: string;
  time: string;
  arrive: string;
  total: number;
  ticket: number;
  fee: number;
  status: Status;
  paid: boolean;
  service: string;
  schedule: string;
  bus: string;
  seat: string;
  card: string;
};

export const STATUSES: Status[] = ["Confirmed", "Pending", "Cancelled"];

export const BOOKINGS: Booking[] = [
  {
    id: "SR-0842",
    ref: "SR-260618-0842",
    customer: "Alex Morgan",
    email: "alex.morgan@email.com",
    phone: "+1 (415) 555-0128",
    from: "San Francisco",
    to: "Los Angeles",
    date: "Jun 18",
    time: "08:00",
    arrive: "14:30",
    total: 31,
    ticket: 29,
    fee: 2,
    status: "Confirmed",
    paid: true,
    service: "Premium shuttle",
    schedule: "SR 102",
    bus: "BUS-001",
    seat: "A3",
    card: "Visa ending 4242",
  },
  {
    id: "SR-0841",
    ref: "SR-260616-0841",
    customer: "Olivia Bennett",
    email: "olivia.bennett@email.com",
    phone: "+1 (619) 555-0142",
    from: "San Diego",
    to: "Los Angeles",
    date: "Jun 16",
    time: "09:30",
    arrive: "12:15",
    total: 21,
    ticket: 19,
    fee: 2,
    status: "Confirmed",
    paid: true,
    service: "Standard",
    schedule: "SR 214",
    bus: "BUS-004",
    seat: "C1",
    card: "Visa ending 1881",
  },
  {
    id: "SR-0840",
    ref: "SR-260615-0840",
    customer: "Ethan Parker",
    email: "ethan.parker@email.com",
    phone: "+1 (415) 555-0177",
    from: "San Francisco",
    to: "Sacramento",
    date: "Jun 15",
    time: "12:00",
    arrive: "14:10",
    total: 17,
    ticket: 15,
    fee: 2,
    status: "Pending",
    paid: false,
    service: "Standard",
    schedule: "SR 305",
    bus: "BUS-002",
    seat: "B4",
    card: "Awaiting payment",
  },
  {
    id: "SR-0839",
    ref: "SR-260614-0839",
    customer: "Maya Robinson",
    email: "maya.robinson@email.com",
    phone: "+1 (213) 555-0190",
    from: "Los Angeles",
    to: "San Diego",
    date: "Jun 14",
    time: "10:00",
    arrive: "12:45",
    total: 21,
    ticket: 19,
    fee: 2,
    status: "Confirmed",
    paid: true,
    service: "Standard",
    schedule: "SR 118",
    bus: "BUS-003",
    seat: "D2",
    card: "Mastercard ending 5510",
  },
  {
    id: "SR-0838",
    ref: "SR-260614-0838",
    customer: "Noah Williams",
    email: "noah.williams@email.com",
    phone: "+1 (916) 555-0163",
    from: "Sacramento",
    to: "San Francisco",
    date: "Jun 14",
    time: "16:00",
    arrive: "18:10",
    total: 17,
    ticket: 15,
    fee: 2,
    status: "Cancelled",
    paid: false,
    service: "Standard",
    schedule: "SR 306",
    bus: "BUS-005",
    seat: "A1",
    card: "Refunded",
  },
];
