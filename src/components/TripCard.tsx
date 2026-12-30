import type { Trip } from "@/services/api";

function Stop({ time, city }: { time: string; city: string }) {
  return (
    <div>
      <p className="text-2xl font-bold">{time}</p>
      <p className="text-xs text-muted">{city}</p>
    </div>
  );
}

export default function TripCard({ trip }: { trip: Trip }) {
  return (
    <article className="card flex flex-col gap-4 sm:flex-row sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-4">
          <span className={trip.bestValue ? "pill bg-amber-100" : "pill"}>{trip.bestValue ? "Best value" : "Direct"}</span>
          <h3 className="text-sm">
            {trip.busType} shuttle · {trip.id}
          </h3>
        </div>

        <div className="mt-4 flex items-start gap-4 sm:gap-8">
          <Stop time={trip.departure} city={trip.from} />
          <p className="pt-2 text-xs whitespace-nowrap text-muted">{trip.duration} →</p>
          <Stop time={trip.arrival} city={trip.to} />
        </div>

        <p className="mt-4 text-xs text-muted">{trip.amenities.join(" · ")}</p>
      </div>

      <div className="flex shrink-0 items-end justify-between gap-3 sm:flex-col sm:justify-end">
        <div className="sm:text-right">
          <p className="price">${trip.price}</p>
          <p className="text-xs text-muted">{trip.seatsLeft} seats left</p>
        </div>
        <button className="btn btn-primary cursor-pointer">Select seats →</button>
      </div>
    </article>
  );
}