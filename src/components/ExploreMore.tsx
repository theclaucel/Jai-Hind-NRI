import React from "react";
import { ArrowRight, Images } from "lucide-react";
import { SERVICE_GROUPS } from "../data";
import { pageUrl, serviceUrl } from "../links";
import Icon from "./Icon";

// Two ways on from a page: the projects we have done, and the four service pages
export default function ExploreMore() {
  return (
    <section id="explore" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="eyebrow">Explore</span>
          <h2 className="section-title mt-4">
            See what we do, <span className="font-accent text-gold-700">and how we do it</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Our works */}
          <a
            href={pageUrl("ourworks")}
            className="group flex flex-col justify-between rounded-3xl bg-navy-950 p-8 text-left text-white transition duration-300 hover:-translate-y-1 hover:shadow-2xl md:p-10"
            id="explore-works"
          >
            <div>
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-300">
                <Images className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold tracking-tight md:text-3xl">Our works</h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-white/70">
                Case studies of the construction, renovation and property care we have handled, with photos of the work.
              </p>
            </div>
            <span className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">
              Explore our works
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </a>

          {/* Our services */}
          <div className="rounded-3xl bg-slate-50 p-8 text-left ring-1 ring-slate-900/5 md:p-10" id="explore-services">
            <h3 className="font-heading text-2xl font-bold tracking-tight text-navy-950 md:text-3xl">Our services</h3>
            <p className="mt-3 max-w-md text-base leading-relaxed text-slate-600">
              Choose a service to see everything it covers.
            </p>
            <ul className="mt-6 divide-y divide-slate-200">
              {SERVICE_GROUPS.map((group) => (
                <li key={group.id}>
                  <a href={serviceUrl(group.id)} className="group flex items-center gap-4 py-4" id={`explore-service-${group.id}`}>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-50 text-gold-700 ring-1 ring-gold-200/60">
                      <Icon name={group.iconName} size={18} />
                    </span>
                    <span className="flex-1 font-heading text-lg font-semibold tracking-tight text-navy-950 transition-colors group-hover:text-gold-700">
                      {group.title}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-gold-700" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
