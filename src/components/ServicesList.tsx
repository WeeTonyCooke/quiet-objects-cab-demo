import SectionLabel from "./ui/SectionLabel";

const services = [
  "Airport transfers",
  "City & county runs",
  "Further afield",
  "Weekly commuters",
  "Early mornings",
  "Late arrivals",
];

export default function ServicesList() {
  return (
    <section className="px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-[46rem]">
        <SectionLabel>Kinds of run</SectionLabel>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-[1.6rem] border border-black/6 bg-white/55 px-5 py-5 backdrop-blur-sm"
            >
              <p className="text-[15px] font-medium tracking-[-0.025em]">
                {service}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
