function Events() {
  return (
    <section id="events" className="bg-yellow-50 px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-xl border border-green-200 bg-white p-8">
          <h2 className="text-3xl font-bold text-emerald-900">Events</h2>
          <p className="mt-4 text-emerald-700">
            This section includes placeholder information for upcoming and past YIC events.
          </p>
          <button
            type="button"
            className="mt-6 rounded-lg bg-green-500 px-5 py-2.5 font-semibold text-white transition hover:bg-green-600"
          >
            Explore Events
          </button>
        </div>
      </div>
    </section>
  );
}

export default Events;
