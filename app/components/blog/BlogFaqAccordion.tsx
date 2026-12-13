import { ChevronDown } from "lucide-react";
import type { BlogFaqItem } from "@/app/blog/blogData";

export default function BlogFaqAccordion({ faqs }: { faqs: BlogFaqItem[] }) {
  return (
    <div className="divide-y divide-[#172B3A]/12 border border-[#172B3A]/12 bg-white">
      {faqs.map((faq, idx) => (
        <details key={faq.question} open={idx === 0} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#A25832] [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-[15px] font-bold leading-snug text-[#172B3A] sm:text-base">
              {faq.question}
            </h3>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-[#A25832] transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="border-t border-[#172B3A]/8 bg-[#FAF9F6] px-5 py-4 text-[14.5px] leading-relaxed text-[#364957]">
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
