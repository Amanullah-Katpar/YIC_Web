function Categories() {
  // Simple category data for beginner-friendly card rendering.
  const categoryItems = [
    {
      title: "Technology & AI",
      image:
        "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2",
    },
    {
      title: "Environment & Sustainability",
      image:
        "https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2",
    },
    {
      title: "Health & Wellbeing",
      image:
        "https://images.pexels.com/photos/6787202/pexels-photo-6787202.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2",
    },
    {
      title: "Education & Learning",
      image:
        "https://images.pexels.com/photos/6147369/pexels-photo-6147369.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2",
    },
  ];

  return (
    <section id="categories" className="bg-green-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-4">
          <h2 className="scroll-animate text-4xl font-extrabold text-emerald-900">Challenge Categories</h2>
          <div className="hidden h-[2px] flex-1 bg-green-700 md:block" />
        </div>
        <p className="scroll-animate mt-3 text-lg text-emerald-700">Focus areas for our competitions.</p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categoryItems.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl bg-white p-8 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mx-auto h-20 w-20 overflow-hidden rounded-full border border-green-100 bg-green-50 shadow-sm">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="scroll-animate mt-6 text-2xl font-bold text-emerald-900">{item.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
