import SectionLabel from "./ui/SectionLabel";
import { whatsappHref } from "../data/driver";

const faqs = [
  {
    q: "How do I get a price?",
    a: "Message Seán on WhatsApp with the date, pickup, and destination. He’ll reply with a fixed price before you travel.",
  },
  {
    q: "Is there an app?",
    a: "No. Bookings go straight to Seán on WhatsApp. Same thread for price, changes, and pickup details.",
  },
  {
    q: "What if my flight is delayed?",
    a: "Give the flight number when you book. Seán tracks it and waits — you’re not charged for a delay on the airline’s side.",
  },
  {
    q: "Do you only do airport runs?",
    a: "Airport is the bread and butter, but Seán also covers city, county, and further afield by arrangement — weddings, ferry ports, golf days.",
  },
  {
    q: "Can I book a regular commute?",
    a: "Yes. Weekly or monthly blocks are available at a locked rate. Message with your usual route and preferred times.",
  },
  {
    q: "How do I pay?",
    a: "Cash or card on the day is usual. For commuter packages, Seán will agree payment when you book the block.",
  },
];

export default function FAQ() {
  return (
    <section className="px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-[46rem]">
        <SectionLabel>Common questions</SectionLabel>

        <h2 className="mt-2 text-[2.4rem] font-medium leading-[0.98] tracking-[-0.06em] text-[var(--text-primary)] lg:text-[3rem]">
          Things people ask.
        </h2>

        <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
          {faqs.map((faq) => (
            <div key={faq.q} className="py-5">
              <h3 className="text-[15px] font-medium tracking-[-0.025em]">
                {faq.q}
              </h3>

              <p className="mt-2 max-w-[34rem] text-sm leading-6 text-black/70">
                {faq.a}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-7 text-sm text-black/55">
          Question not here?{" "}
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--hero-accent)] underline underline-offset-4"
          >
            WhatsApp Seán
          </a>{" "}
          and he’ll answer.
        </p>
      </div>
    </section>
  );
}
