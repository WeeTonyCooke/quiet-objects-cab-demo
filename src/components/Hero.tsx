import { driver } from "../data/driver";
import SectionLabel from "./ui/SectionLabel";
import WhatsAppButton from "./ui/WhatsAppButton";
import PhoneLink from "./ui/PhoneLink";

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[88svh] flex-col overflow-hidden border-b border-black/5 bg-[var(--bg-base)] px-6 pb-10 pt-6 lg:min-h-[760px] lg:px-10 lg:py-10">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#f7f3e8_0%,rgba(241,236,222,0.9)_38%,transparent_70%)]" />

      <header className="relative z-10 flex items-start justify-between">
        <div className="leading-tight">
          <SectionLabel>{driver.trade}</SectionLabel>

          <p className="mt-1 text-[17px] font-medium tracking-[-0.03em] text-[var(--text-primary)]">
            {driver.name}
          </p>
        </div>

        <p className="max-w-[12rem] text-right text-xs leading-5 text-black/60">
          Dublin City
          <br />
          Co. Dublin · Airport · Further
        </p>
      </header>

      <div className="relative z-10 mt-auto grid gap-10 lg:grid-cols-[1fr_0.92fr] lg:items-end">
        <div className="order-2 lg:order-1">
          <SectionLabel>Pre-booked · Fixed price · No app</SectionLabel>

          <h1 className="mt-4 max-w-sm text-[3.35rem] font-medium leading-[0.9] tracking-[-0.06em] text-[var(--text-primary)] lg:max-w-xl lg:text-[4.8rem]">
            Dublin Airport.
            <br />
            <span className="font-normal italic text-[var(--hero-accent)]">Sorted.</span>
          </h1>

          <p className="mt-6 max-w-[30rem] text-base leading-7 text-black/72 lg:text-lg lg:leading-8">
            Seán covers Dublin City, Co. Dublin, and surrounding areas. Send a
            date and a destination on WhatsApp — he’ll reply with a price.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
            <span className="border border-[var(--hero-accent)]/15 bg-[var(--hero-accent-soft)] px-4 py-[0.72rem] text-[10px] uppercase tracking-[0.22em] text-[var(--hero-accent)]">
              FIXED PRICE
            </span>

            <span className="border border-[var(--hero-accent)]/15 bg-[var(--hero-accent-soft)] px-4 py-[0.72rem] text-[10px] uppercase tracking-[0.22em] text-[var(--hero-accent)]">
              SAME DRIVER
            </span>

            <span className="border border-[var(--hero-accent)]/15 bg-[var(--hero-accent-soft)] px-4 py-[0.72rem] text-[10px] uppercase tracking-[0.22em] text-[var(--hero-accent)]">
              NO APP
            </span>
          </div>

          <div className="mt-10 space-y-3 lg:max-w-sm">
            <WhatsAppButton>Message Seán</WhatsAppButton>

            <p className="text-center text-sm text-black/50">
              Usually replies within the hour.
            </p>

            <div className="flex justify-center pt-1">
              <PhoneLink />
            </div>
          </div>
        </div>

        <div className="order-1 overflow-hidden rounded-[2rem] border border-white/60 bg-[#c5d0de] shadow-2xl lg:order-2">
          <div className="relative h-[23rem] lg:h-[34rem]">
            <img
              src="/runs/quay-car-dawn.png"
              alt="Dark estate car at the kerb on a wet Dublin road at dawn"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-black/20" />
          </div>
        </div>
      </div>
    </section>
  );
}
