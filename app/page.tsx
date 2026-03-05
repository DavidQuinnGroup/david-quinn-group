export default function HomePage() {
  return (
    <main className="pt-24">
      {/* HERO SECTION */}
      <section className="min-h-[calc(100vh-6rem)] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
          }}
        />

        <div className="relative z-20 text-center px-6">
  <h1 className="text-5xl md:text-7xl font-extralight tracking-[0.15em]">
    David Quinn Group
  </h1>

  <p className="mt-6 text-lg md:text-xl text-gray-300">
    Luxury Real Estate Advisor
  </p>

  <p className="mt-2 text-sm tracking-[0.3em] text-gray-500 uppercase">
    Compass | The Pedal Group
  </p>

  <div className="mt-10">
    <a
      href="/properties"
      className="border border-[#F5F3EE] px-8 py-4 text-sm tracking-widest hover:bg-[#F5F3EE] hover:text-black transition-all duration-500"
    >
      VIEW PROPERTIES
    </a>
  </div>
</div>
      </section>

      {/* INTRO SECTION */}
      <section className="py-32 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-light mb-8">
          Where Construction Expertise Meets Strategic Representation
        </h2>
        <p className="text-gray-400 leading-relaxed text-lg">
          With over three decades of custom home construction and development
          experience, David Quinn offers clients a rare advantage —
          architectural understanding, structural insight, and market precision.
        </p>
      </section>

    </main>
  );
}