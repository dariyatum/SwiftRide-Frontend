import Image from "next/image";
import Link from "next/link";

const routes = [
  { from: "San Francisco", to: "Los Angeles", duration: "6h 30m", price: 29 },
  { from: "San Diego", to: "Los Angeles", duration: "2h 30m", price: 19 },
  { from: "San Francisco", to: "Sacramento", duration: "1h 45m", price: 15 },
];

const features = [
  {
    title: "Comfort comes standard",
    text: "Roomy seats, Wi-Fi and charging so you arrive feeling refreshed.",
  },
  {
    title: "Your time matters",
    text: "Convenient city-center stops and dependable daily departures.",
  },
  {
    title: "Simple from start to stop",
    text: "Transparent fares, easy booking and support whenever you need it.",
  },
];

// Wider than the default container, to match the 1280px content in the mockup
const wrap = "container-page max-w-[83rem]";

export default function Home() {
  return (
    <div className="pb-16 md:pb-20">
      <div className={`${wrap} pt-4 md:pt-6`}>
        <section className="hero lg:p-10 lg:pr-[30px]">
          <div className="lg:self-start">
            <p className="eyebrow">Less planning. More going.</p>
            <h1 className="mt-5 text-hero leading-snug">
              Your next stop,
              <br />
              something good.
            </h1>
            <p className="mt-3 max-w-md text-lg leading-6 text-muted">
              Skip the traffic. Settle into a comfortable shuttle. Book your
              next city-to-city ride in a few easy steps.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted lg:mt-12">
              <span className="rounded-full bg-white py-1 pl-3 pr-12 text-xs font-bold text-navy">
                ★&nbsp; 4.9 / 5 riders
              </span>
              <span>Safe rides. Happy arrivals.</span>
            </div>
          </div>
          <Image
            src="/hero.png"
            alt="A blue shuttle driving along a coastal road"
            width={540}
            height={343}
            preload
            className="h-auto w-full lg:justify-self-end"
          />
        </section>

        <form action="/search-trips" className="card mt-6 px-6 py-5">
          <h2 className="mb-3 text-xl">Where are you headed?</h2>
          <div className="search-form">
            <label className="label">
              From
              <input
                name="from"
                placeholder="San Francisco"
                required
                className="input mt-2 h-13 font-normal"
              />
            </label>
            <label className="label">
              To
              <input
                name="to"
                placeholder="Los Angeles"
                required
                className="input mt-2 h-13 font-normal"
              />
            </label>
            <label className="label">
              Departure date
              <input
                name="date"
                type="date"
                required
                className="input mt-2 h-13 font-normal"
              />
            </label>
            <label className="label">
              Passengers
              <select name="passengers" className="input mt-2 h-13 font-normal">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "adult" : "adults"}
                  </option>
                ))}
              </select>
            </label>
            <button className="btn btn-primary btn-block mb-2 h-12 lg:min-w-57">
              Search trips →
            </button>
          </div>
        </form>
      </div>

      <section className={`${wrap} mt-14`}>
        <p className="eyebrow">The city is calling</p>
        <h2 className="mt-3 text-3xl">Popular routes</h2>
        <p className="mt-1 text-muted">
          Your favorite destinations, one easy ride away.
        </p>
        <ul className="grid-cards mt-6">
          {routes.map((r) => (
            <li key={`${r.from}-${r.to}`}>
              <Link
                href={{
                  pathname: "/search-trips",
                  query: { from: r.from, to: r.to },
                }}
                className="card block p-5 hover:border-primary"
              >
                <span className="pill pr-7 text-primary">Daily departures</span>
                <p className="mt-3 text-muted">{r.from} →</p>
                <h3 className="text-2xl">{r.to}</h3>
                <div className="mt-2 flex items-end justify-between">
                  <span className="text-sm text-muted">
                    {r.duration} · from
                  </span>
                  <span className="price text-3xl">${r.price}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} mt-14`}>
        <h2 className="text-3xl">A better way to travel</h2>
        <ol className="grid-cards mt-7 gap-8">
          {features.map((f, i) => (
            <li key={f.title}>
              <span className="font-bold text-primary">0{i + 1}</span>
              <h3 className="mt-3 text-lg">{f.title}</h3>
              <p className="mt-2 max-w-60 text-sm text-muted">{f.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
