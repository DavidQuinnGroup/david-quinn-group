import ValuationForm from "@/components/ValuationForm";

export default function HomeValue() {
  return (
    <main className="pt-32 px-6 md:px-16">
      <section className="max-w-3xl mx-auto py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-light mb-6">
          What’s Your Home Worth?
        </h1>
        <p className="text-gray-400 mb-12">
          Receive a personalized market valuation based on hyper-local data,
          current demand, and property-specific features.
        </p>

        <ValuationForm />
      </section>
    </main>
  );
}