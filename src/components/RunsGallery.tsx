import SectionLabel from "./ui/SectionLabel";
import { runs, type RunItem } from "../data/runs";

function RunCard({ item }: { item: RunItem }) {
  return (
    <article className="overflow-hidden rounded-[2rem] border border-black/5 bg-white">
      <img
        src={item.image}
        alt={item.alt}
        className="h-64 w-full object-cover lg:h-80"
      />

      <div className="p-5">
        <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--text-primary)]/55">
          {item.category}
        </p>

        <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-black/50">
          {item.location}
        </p>

        <h3 className="mt-2 text-lg font-medium tracking-[-0.03em]">
          {item.title}
        </h3>

        <p className="mt-1 text-sm leading-6 text-black/65">{item.detail}</p>
      </div>
    </article>
  );
}

export default function RunsGallery() {
  return (
    <section className="px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-[60rem]">
        <div className="mb-5">
          <SectionLabel>On the road</SectionLabel>
          <h2 className="mt-2 text-[2.4rem] font-medium leading-[0.98] tracking-[-0.06em] text-[var(--text-primary)]">
            Recent runs.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {runs.map((item) => (
            <RunCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
