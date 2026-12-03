import React from "react";
import { Check, Image as ImageIcon, MapPin } from "lucide-react";
import { CASE_STUDIES, BEFORE_AFTER } from "../works";
import Photo from "./Photo";

// A photo, or a quiet panel saying it is coming
export function WorkPhoto({ src, alt, label, className = "" }: { src?: string; alt: string; label?: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {src ? (
        <Photo src={src} widths={[640, 1280]} sizes="(min-width: 1024px) 560px, 100vw" alt={alt} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-400">
          <ImageIcon className="h-8 w-8" />
          <span className="text-sm">Photo coming soon</span>
        </div>
      )}
      {label && (
        <span className="absolute left-3 top-3 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">{label}</span>
      )}
    </div>
  );
}

// Published case studies alternate the photo and text layout.
export function CaseStudySection() {
  const studies = CASE_STUDIES.filter((study) => !study.sample);
  if (studies.length === 0) return null;

  return (
    <section id="case-studies" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-20">
          <span className="eyebrow">Case studies</span>
          <h2 className="section-title mt-4">
            How we <span className="font-accent text-gold-700">did it</span>
          </h2>
        </div>

        <div className="space-y-20 md:space-y-28">
          {studies.map((study, index) => (
            <article key={study.id} id={study.id} className="grid grid-cols-1 items-center gap-10 text-left md:grid-cols-2 lg:gap-16">
              <WorkPhoto
                src={study.photo}
                alt={study.photoAlt ?? study.title}
                className={`aspect-[4/3] rounded-3xl shadow-xl shadow-navy-950/10 ${index % 2 === 1 ? "md:order-2" : ""}`}
              />
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-semibold text-gold-700">{study.kind}</span>
                </div>
                <h3 className="font-heading mt-3 text-2xl font-bold tracking-tight text-navy-950 md:text-3xl">{study.title}</h3>
                {study.location && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-500">
                    <MapPin className="h-4 w-4" />
                    {study.location}
                  </p>
                )}
                <p className="mt-4 text-base leading-relaxed text-slate-600">{study.summary}</p>
                <h4 className="mt-6 text-sm font-semibold text-navy-950">How we did it</h4>
                <ul className="mt-3 space-y-3">
                  {study.steps.map((step) => (
                    <li key={step} className="flex items-start gap-3 text-base leading-relaxed text-slate-600">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-gold-700" />
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Published works shown as a before photo beside an after photo.
export function BeforeAfterSection() {
  const works = BEFORE_AFTER.filter((work) => !work.sample);
  if (works.length === 0) return null;

  return (
    <section id="before-after" className="bg-slate-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-16">
          <span className="eyebrow">Before and after</span>
          <h2 className="section-title mt-4">
            The difference <span className="font-accent text-gold-700">the work makes</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {works.map((work) => (
            <article key={work.id} id={work.id} className="rounded-3xl bg-white p-5 text-left shadow-sm ring-1 ring-slate-900/5 md:p-6">
              <div className="grid grid-cols-2 gap-3">
                <WorkPhoto src={work.before} alt={`${work.title}, before`} label="Before" className="aspect-[4/3] rounded-2xl" />
                <WorkPhoto src={work.after} alt={`${work.title}, after`} label="After" className="aspect-[4/3] rounded-2xl" />
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <h3 className="font-heading text-xl font-semibold tracking-tight text-navy-950">{work.title}</h3>
              </div>
              <p className="mt-2 text-base leading-relaxed text-slate-600">{work.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
