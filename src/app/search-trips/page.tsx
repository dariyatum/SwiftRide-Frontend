import TripSearch from "@/components/TripSearch";
import { getTrips } from "@/services/api";

export default async function SearchTripsPage() {
  const trips = await getTrips();
  return (
    <div className="bg-page text-navy">
      <TripSearch trips={trips} />
    </div>
  );
}