"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { BlogFaqItem } from "@/app/blog/blogData";
import { cn } from "@/lib/utils";

export default function BlogFaqAccordion({ faqs }: { faqs: BlogFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#172B3A]/12 border border-[#172B3A]/12 bg-white">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        return (
          <div key={faq.question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#A25832]"
              >
                <span className="font-display text-[15px] font-bold leading-snug text-[#172B3A] sm:text-base">
                  {faq.question}
                </span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-[#A25832] transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              hidden={!isOpen}
              className="border-t border-[#172B3A]/8 bg-[#FAF9F6] px-5 py-4 text-[14.5px] leading-relaxed text-[#364957]"
            >
              {faq.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
