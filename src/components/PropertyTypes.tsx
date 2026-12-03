import React, { useEffect, useRef, useState } from "react";
import { PROPERTY_TYPES } from "../data";
import { pageUrl } from "../links";
import Icon from "./Icon";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

export default function PropertyTypes() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Which arrows still have somewhere to go
  const update = () => {
    const track = trackRef.current;
    if (!track) return;
    setAtStart(track.scrollLeft < 4);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Move by one card and its gap
  const slide = (direction: number) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>("[data-card]");
    if (!track || !card) return;
    track.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <section id="property-types" className="bg-slate-50 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        {/* Section Heading Module */}
        <div className="mx-auto mb-16 max-w-3xl text-center md:mb-20">
          <span className="eyebrow">Versatile expertise</span>
          <h2 className="section-title mt-4">
            Any property. <span className="font-accent text-gold-700">Handled with care.</span>
          </h2>
          <p className="section-lead mx-auto mt-6 max-w-2xl">
            From highly compact metropolitan flats to expansive high-street retail buildings and wide industrial warehouses. We have in-house engineers trained to inspect and maintain your specific real estate formats.
          </p>
        </div>

        {/* A row of cards without photos that slides sideways; the arrows move it one card at a time */}
        <div className="mb-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => slide(-1)}
            disabled={atStart}
            aria-label="Previous property type"
            className="grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-white text-navy-950 ring-1 ring-slate-200 transition hover:ring-gold-500 disabled:cursor-default disabled:opacity-40 disabled:hover:ring-slate-200"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => slide(1)}
            disabled={atEnd}
            aria-label="Next property type"
            className="grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-navy-950 text-white transition hover:bg-navy-900 disabled:cursor-default disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div
          ref={trackRef}
          onScroll={update}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PROPERTY_TYPES.map((property) => (
            <div
              key={property.id}
              data-card
              id={`property-type-card-${property.id}`}
              className="card flex w-[85%] shrink-0 snap-start flex-col justify-between p-8 text-left sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <div>
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-50 text-gold-700">
                  <Icon name={property.iconName} size={24} />
                </div>
                <h3 className="font-heading text-xl font-semibold tracking-tight text-navy-950">{property.name}</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{property.description}</p>
              </div>
              <a
                href={pageUrl("contact")}
                className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-navy-900 transition-colors hover:text-gold-700"
              >
                Inquire unit spec
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>

        {/* Call to action card banner */}
        <div className="mt-16 flex flex-col items-start justify-between gap-8 rounded-3xl bg-gradient-to-br from-navy-900 to-navy-950 p-8 text-left md:flex-row md:items-center md:p-12">
          <div className="max-w-2xl">
            <h4 className="font-heading text-2xl font-bold tracking-tight text-balance text-white md:text-3xl">
              Have an atypical property setup or multi-plot portfolio?
            </h4>
            <p className="mt-3 text-base leading-relaxed text-white/70">
              We provide customized commercial, warehouse log or family plot inspection checklists configured to your strict on-ground expectations. Let us custom-design a routine audit plan for your assets.
            </p>
          </div>

          <a
            href={pageUrl("contact")}
            className="btn btn-primary btn-lg shrink-0"
            id="property-types-custom-cta"
          >
            Request custom portfolio plan
          </a>
        </div>

      </div>
    </section>
  );
}
