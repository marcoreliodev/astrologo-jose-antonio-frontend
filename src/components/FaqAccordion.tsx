import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import type { FaqItem } from "../lib/faq-data";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-2xl border border-line bg-white transition-colors"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="font-display text-base font-semibold text-noturno">
                {item.question}
              </span>
              <ChevronDown
                size={20}
                className="shrink-0 text-bronze transition-transform duration-300"
                style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
              />
            </button>
            {isOpen && (
              <div
                className="px-6 pb-5"
                style={{ animation: "accordion-open 0.25s ease-out" }}
              >
                <p className="text-sm leading-relaxed text-ink-soft">{item.answer}</p>
                {item.cta && (
                  <a
                    href={item.cta.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-95"
                  >
                    <MessageCircle size={16} />
                    {item.cta.label}
                  </a>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
