import React from "react";
import { ArrowRight } from "lucide-react";
import { TRUST_ITEMS } from "../data";
import { pageUrl } from "../links";
import Icon from "./Icon";
import { m } from "motion/react";

// Tiles of different sizes (a "bento" grid): the first tile is dark, the fourth is gold-tinted, and the last tile is a call to action
const TILE_STYLES = [
  { span: "md:col-span-2", surface: "bg-navy-950 text-white", icon: "bg-gold-500/15 text-gold-300", text: "text-white/70" },
  { span: "", surface: "bg-slate-50 ring-1 ring-slate-900/5", icon: "bg-white text-gold-700 shadow-sm", text: "text-slate-600" },
  { span: "", surface: "bg-slate-50 ring-1 ring-slate-900/5", icon: "bg-white text-gold-700 shadow-sm", text: "text-slate-600" },
  { span: "md:col-span-2", surface: "bg-gold-50 ring-1 ring-gold-200/60", icon: "bg-white text-gold-700 shadow-sm", text: "text-slate-600" },
  { span: "", surface: "bg-slate-50 ring-1 ring-slate-900/5", icon: "bg-white text-gold-700 shadow-sm", text: "text-slate-600" },
  { span: "", surface: "bg-slate-50 ring-1 ring-slate-900/5", icon: "bg-white text-gold-700 shadow-sm", text: "text-slate-600" },
];

export default function Trust() {
  return (
    <section id="why-us" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        {/* Section Heading Module */}
        <div className="mx-auto mb-16 max-w-3xl text-center md:mb-20">
          <span className="eyebrow">Why NRIs trust Jai Hind</span>
          <h2 className="section-title mt-4">
            Complete peace of mind, <span className="font-accent text-gold-700">every single day</span>
          </h2>
          <p className="section-lead mx-auto mt-6 max-w-2xl">
            Distance should not mean distress. We treat your property investment inside Tamil Nadu with the same care, diligence, and visual clarity as you would.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TRUST_ITEMS.map((item, index) => {
            const tile = TILE_STYLES[index % TILE_STYLES.length];
            return (
              <m.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
                className={`flex flex-col justify-between rounded-3xl p-8 text-left transition duration-300 hover:-translate-y-1 hover:shadow-xl md:p-10 ${tile.span} ${tile.surface}`}
                id={`trust-card-${item.id}`}
              >
                <div className={`mb-10 flex h-12 w-12 items-center justify-center rounded-2xl ${tile.icon}`}>
                  <Icon name={item.iconName} size={24} />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold tracking-tight md:text-2xl">
                    {item.title}
                  </h3>
                  <p className={`mt-3 text-base leading-relaxed ${tile.text}`}>
                    {item.description}
                  </p>
                </div>
              </m.div>
            );
          })}

          {/* Call to action tile */}
          <m.a
            href={pageUrl("contact")}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="group flex flex-col justify-between rounded-3xl bg-gold-500 p-8 text-left text-navy-950 transition duration-300 hover:-translate-y-1 hover:bg-gold-400 hover:shadow-xl md:p-10"
            id="trust-card-contact"
          >
            <h3 className="font-heading text-xl font-semibold tracking-tight md:text-2xl">
              Not sure where to start?
            </h3>
            <span className="mt-10 inline-flex items-center gap-2 text-base font-semibold">
              Talk to us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </m.a>
        </div>

      </div>
    </section>
  );
}
