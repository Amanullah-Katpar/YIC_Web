function Events() {
  // Basic event data list for cards.
  const events = [
    {
      title: "Innovation Summit",
      description: "A showcase of breakthrough ideas and youth-led product demos.",
      image:
        "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Startup Bootcamp",
      description: "Hands-on training for MVP building, pitching, and team collaboration.",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Sustainability Challenge",
      description: "Students co-create practical solutions for environmental impact.",
      image:
        "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=900&q=80",
    },
  ];

  return (
    <section id="events" className="bg-green-50 px-6 py-20 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-4">
          <h2 className="scroll-animate text-4xl font-extrabold text-emerald-900">Past Events</h2>
          <div className="hidden h-[2px] flex-1 bg-green-700 md:block" />
        </div>
        <p className="scroll-animate mt-3 max-w-2xl text-lg text-emerald-700">
            A look at impactful events where young innovators built, learned, and collaborated.
        </p>

        {/* Responsive cards grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <article
              key={event.title}
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-full w-full object-cover transition-all duration-300 ease-in-out group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="scroll-animate text-2xl font-bold text-emerald-900">{event.title}</h3>
                <p className="scroll-animate mt-3 line-clamp-2 text-base text-emerald-700">{event.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Events;
