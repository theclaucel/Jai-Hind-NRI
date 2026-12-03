import React from "react";
import { ArrowRight } from "lucide-react";
import { SERVICE_GROUPS } from "../data";
import { serviceUrl } from "../links";
import Icon from "./Icon";

// The four service pages as cards on the home page: a way in for visitors and links for search engines to follow
export default function HomeServices() {
  return (
    <section id="services" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-16">
          <span className="eyebrow">Our services</span>
          <h2 className="section-title mt-4">
            Everything your property needs, <span className="font-accent text-gold-700">handled locally</span>
          </h2>
          <p className="section-lead mx-auto mt-6 max-w-2xl">
            From tenants and repairs to new construction and sales, we take care of the work on the ground while you are abroad.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {SERVICE_GROUPS.map((group) => (
            <a
              key={group.id}
              href={serviceUrl(group.id)}
              className="card group flex flex-col p-8 text-left"
              id={`home-service-${group.id}`}
            >
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-50 text-gold-700">
                <Icon name={group.iconName} size={24} />
              </div>
              <h3 className="font-heading text-xl font-semibold tracking-tight text-navy-950 transition-colors group-hover:text-gold-700">
                {group.title}
              </h3>
              <p className="mt-3 flex-1 text-base leading-relaxed text-slate-600">{group.tagline}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-navy-900 transition-colors group-hover:text-gold-700">
                Learn more
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
