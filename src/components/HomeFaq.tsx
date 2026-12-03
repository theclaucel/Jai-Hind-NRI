import React from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "../data";

// The questions owners abroad ask most. Each answer opens in place; the text is in the page either way, so search engines read it.
export default function HomeFaq() {
  return (
    <section id="faq" className="bg-white pb-24 md:pb-32">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        <div className="text-center">
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title mt-4">
            What owners abroad <span className="font-accent text-gold-700">often ask</span>
          </h2>
        </div>

        <div className="mt-12 divide-y divide-slate-200 rounded-3xl bg-slate-50 px-6 ring-1 ring-slate-900/5 md:px-8">
          {FAQS.map((item, index) => (
            <details key={item.question} className="group py-6" open={index === 0} id={`faq-${index + 1}`}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-lg font-semibold tracking-tight text-navy-950 marker:hidden [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown className="h-5 w-5 shrink-0 text-gold-700 transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="mt-4 pr-8 text-left text-base leading-relaxed text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
