import React from "react";
import { ArrowRight } from "lucide-react";
import { BEFORE_AFTER } from "../works";
import { pageUrl } from "../links";
import { WorkPhoto } from "./CaseStudies";

// A short preview of the Our works page on the home page: the before and after photos, and a button to the full page
export default function HomeWorksPreview() {
  // One work is enough here: the rest wait on the Our works page
  const work = BEFORE_AFTER.find((item) => !item.sample && item.before && item.after);
  if (!work) return null;

  return (
    <section id="works-preview" className="bg-slate-50 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-16">
          <span className="eyebrow">Our works</span>
          <h2 className="section-title mt-4">
            See the difference <span className="font-accent text-gold-700">our work makes</span>
          </h2>
          <p className="section-lead mx-auto mt-6 max-w-2xl">
            One of the jobs we have finished, shown before and after. See more on our works page.
          </p>
        </div>

        <a
          href={`${pageUrl("ourworks")}#${work.id}`}
          className="card group mx-auto flex max-w-3xl flex-col p-5 text-left md:p-6"
          id={`home-work-${work.id}`}
        >
          <div className="grid grid-cols-2 gap-3">
            <WorkPhoto src={work.before} alt={`${work.title}, before`} label="Before" className="aspect-[4/5] rounded-2xl" />
            <WorkPhoto src={work.after} alt={`${work.title}, after`} label="After" className="aspect-[4/5] rounded-2xl" />
          </div>
          <h3 className="font-heading mt-5 text-xl font-semibold tracking-tight text-navy-950 transition-colors group-hover:text-gold-700">
            {work.title}
          </h3>
          <p className="mt-2 text-base leading-relaxed text-slate-600">{work.text}</p>
        </a>

        <div className="mt-12 text-center">
          <a href={pageUrl("ourworks")} className="btn btn-primary btn-lg inline-flex items-center gap-2" id="home-explore-works-btn">
            Explore our works
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
