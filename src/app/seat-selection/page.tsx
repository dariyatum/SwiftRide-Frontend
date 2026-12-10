export default function SearchTripsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">Search Trips</h1>

      <form className="grid gap-4 sm:grid-cols-3">
        <input name="from" placeholder="From" className="rounded-md border px-3 py-2" required />
        <input name="to" placeholder="To" className="rounded-md border px-3 py-2" required />
        <input name="date" type="date" className="rounded-md border px-3 py-2" required />

        <button
          type="submit"
          className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 sm:col-span-3"
        >
          Search
        </button>
      </form>
    </section>
  );
}