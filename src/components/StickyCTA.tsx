import { useEffect, useState } from "react";
import { whatsappHref } from "../data/driver";

const HIDE_WHEN_VISIBLE = ["#hero", "#book-flow"];

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="currentColor"
    >
      <path d="M12.04 2C6.58 2 2.14 6.36 2.14 11.72c0 1.7.46 3.36 1.33 4.82L2 22l5.62-1.43a10.1 10.1 0 0 0 4.42.99c5.46 0 9.9-4.36 9.9-9.72S17.5 2 12.04 2Zm0 17.9c-1.42 0-2.81-.37-4.03-1.08l-.29-.17-3.33.85.87-3.2-.19-.31a8.02 8.02 0 0 1-1.25-4.27c0-4.45 3.69-8.07 8.22-8.07s8.22 3.62 8.22 8.07-3.69 8.18-8.22 8.18Zm4.5-6.05c-.25-.12-1.46-.71-1.68-.79-.23-.08-.39-.12-.56.12-.17.25-.64.79-.79.95-.15.17-.29.19-.54.06-.25-.12-1.04-.38-1.98-1.2-.73-.64-1.23-1.44-1.37-1.69-.15-.25-.02-.38.11-.5.12-.12.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.33-.77-1.82-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.84-.87 2.05s.89 2.38 1.02 2.55c.12.17 1.75 2.64 4.25 3.7.59.25 1.06.4 1.42.51.6.19 1.14.16 1.57.1.48-.07 1.46-.59 1.67-1.16.21-.56.21-1.04.15-1.15-.07-.1-.23-.16-.48-.28Z" />
    </svg>
  );
}

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = HIDE_WHEN_VISIBLE.map((sel) =>
      document.querySelector(sel)
    ).filter((el): el is Element => el !== null);

    if (targets.length === 0) {
      setVisible(true);
      return;
    }

    const visibleTargets = new Set<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleTargets.add(entry.target);
          } else {
            visibleTargets.delete(entry.target);
          }
        }
        setVisible(visibleTargets.size === 0);
      },
      { threshold: 0 }
    );

    for (const target of targets) {
      observer.observe(target);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed left-1/2 z-40 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 transition-all duration-300 ease-out motion-reduce:transition-none md:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
      style={{
        bottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)",
      }}
    >
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-3 rounded-[4px] border-[1.5px] border-[var(--hero-accent)] bg-[var(--hero-accent)] px-5 py-4 text-sm font-semibold text-[var(--bg-base)] shadow-[0_10px_28px_rgba(27,58,44,0.25)] transition duration-150 hover:-translate-y-0.5 hover:border-[var(--text-primary)] hover:bg-[var(--whatsapp)] hover:text-white active:scale-[0.98]"
      >
        <span
          aria-hidden="true"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white"
        >
          <WhatsAppIcon />
        </span>

        <span>WhatsApp Seán</span>
      </a>
    </div>
  );
}
