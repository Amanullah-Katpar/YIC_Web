function Categories() {
  // Simple category data for beginner-friendly card rendering.
  const categoryItems = [
    { title: "Technology & AI", icon: "⚙️", iconBg: "bg-green-700" },
    { title: "Environment & Sustainability", icon: "🌿", iconBg: "bg-green-600" },
    { title: "Health & Wellbeing", icon: "❤", iconBg: "bg-orange-500" },
    { title: "Education & Learning", icon: "🎓", iconBg: "bg-teal-600" },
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
              <div
                className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full text-4xl text-white ${item.iconBg}`}
              >
                {item.icon}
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
