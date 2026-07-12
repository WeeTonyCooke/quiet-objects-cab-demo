import SectionLabel from "./ui/SectionLabel";
import WhatsAppButton from "./ui/WhatsAppButton";

const steps = [
  {
    number: "01",
    title: "Send the basics",
    body: "Date, pickup, destination, and flight number if it’s an airport run.",
  },
  {
    number: "02",
    title: "Get a fixed price",
    body: "Seán replies with a clear price before you travel. No meter, no surge.",
  },
  {
    number: "03",
    title: "Same driver at the kerb",
    body: "The person who quotes the run is the person who picks you up.",
  },
];

export default function BookFlow() {
  return (
    <section id="book-flow" className="px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-[46rem]">
        <SectionLabel>Book by WhatsApp</SectionLabel>

        <h2 className="mt-2 max-w-[24rem] text-[3rem] font-medium leading-[0.92] tracking-[-0.07em] text-[var(--text-primary)] lg:max-w-[34rem] lg:text-[4.5rem]">
          Message the run.
          <br />
          Get a price back.
        </h2>

        <p className="mt-6 max-w-[34rem] text-base leading-7 text-black/72 lg:text-lg lg:leading-8">
          No long form. No app to download. One WhatsApp thread covers booking,
          price, and pickup.
        </p>

        <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
          {steps.map((step) => (
            <div
              key={step.number}
              className="grid grid-cols-[3.5rem_1fr] gap-6 py-6 lg:grid-cols-[4.5rem_1fr]"
            >
              <div className="pt-[0.35rem] text-[11px] tracking-[0.22em] text-[var(--text-primary)]/45">
                {step.number}
              </div>

              <div>
                <h3 className="text-[1.2rem] font-medium tracking-[-0.03em]">
                  {step.title}
                </h3>

                <p className="mt-2 max-w-[30rem] text-sm leading-7 text-black/68 lg:text-[15px]">
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 max-w-[28rem]">
          <WhatsAppButton>Message Seán on WhatsApp</WhatsAppButton>

          <p className="mt-4 text-center text-sm text-black/50">
            Opens WhatsApp with a prepared booking message.
          </p>
        </div>
      </div>
    </section>
  );
}
