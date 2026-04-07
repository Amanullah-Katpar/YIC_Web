function Hero() {
  return (
    <section className="bg-gradient-to-b from-green-50 via-white to-yellow-50">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-10 px-6 py-24 md:grid-cols-2 md:px-8">
        <div>
          <p className="mb-3 inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
            Welcome to YIC
          </p>
          <h1 className="text-4xl font-bold leading-tight text-emerald-900 md:text-5xl">
            Youth Innovation Challenge (YIC)
          </h1>
          <p className="mt-4 max-w-xl text-base text-emerald-700 md:text-lg">
            A professional platform for young innovators to collaborate, build ideas, and present impactful
            solutions for real-world challenges.
          </p>
          <div className="mt-8">
            <button
              type="button"
              className="rounded-lg bg-green-500 px-6 py-3 font-semibold text-white transition hover:bg-green-600"
            >
              Join Us
            </button>
          </div>
        </div>

        {/* Placeholder image block for beginners to replace later */}
        <div className="h-72 rounded-2xl border border-green-200 bg-gradient-to-br from-green-100 via-white to-yellow-100 shadow-sm md:h-[420px]" />
      </div>
    </section>
  );
}

export default Hero;
