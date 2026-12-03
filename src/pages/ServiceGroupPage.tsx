import React from "react";
import { ChevronRight, MessageSquare } from "lucide-react";
import { m } from "motion/react";
import { SERVICE_GROUPS, getWhatsAppUrl } from "../data";
import { pageUrl, serviceUrl } from "../links";
import Layout from "../components/Layout";
import PageBanner from "../components/PageBanner";
import PropertyTypes from "../components/PropertyTypes";
import Icon from "../components/Icon";

// One page for a dropdown entry under Services; the HTML file names its group in <body data-group="...">
export default function ServiceGroupPage({ group: groupId }: { group?: string }) {
  const group = SERVICE_GROUPS.find((item) => item.id === groupId);

  if (!group) {
    return (
      <Layout>
        <PageBanner
          title="Service not found"
          description="We could not find that service page."
          crumbs={[{ label: "Home", href: pageUrl() }, { label: "Services" }, { label: "Not found" }]}
        />
        <section className="bg-white py-20 text-center" id="service-not-found">
          <a href={pageUrl()} className="btn btn-primary">
            Back to home
          </a>
        </section>
      </Layout>
    );
  }

  const otherGroups = SERVICE_GROUPS.filter((item) => item.id !== group.id);
  const inquiryMessage = `Hello Jai Hind NRI Properties! I noticed your website and would like to request premium support regarding: ${group.title}. Please provide standard options and a quotation.`;

  return (
    <Layout>
      <PageBanner
        title={group.title}
        description={group.tagline}
        iconName={group.iconName}
        image={group.bannerImage}
        crumbs={[{ label: "Home", href: pageUrl() }, { label: "Services" }, { label: group.title }]}
      />

      <section className="bg-white py-24 md:py-32" id={`service-group-${group.id}`}>
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <p className="section-lead mx-auto mb-20 max-w-3xl text-center md:mb-24 md:text-xl">
            {group.intro}
          </p>

          <h2 className="font-heading mb-8 text-left text-2xl font-bold tracking-tight text-navy-950 md:text-3xl">
            {group.topicsHeading}
          </h2>

          {/* One card for each thing this service covers */}
          {/* A plain two-column list: an icon, the title and the words, with a thin line above each item */}
          <div className="grid grid-cols-1 gap-x-16 md:grid-cols-2">
            {group.topics.map((topic, index) => (
              <m.div
                key={topic.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: (index % 2) * 0.06 }}
                className="flex items-start gap-5 border-t border-slate-200 py-8 text-left"
                id={`topic-${group.id}-${index + 1}`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-50 text-gold-700 ring-1 ring-gold-200/60">
                  <Icon name={topic.iconName} size={22} />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold tracking-tight text-navy-950">{topic.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600">{topic.description}</p>
                </div>
              </m.div>
            ))}
          </div>

          {/* Quote request for this service */}
          <div className="mt-16 flex flex-col items-center gap-5 text-center">
            <p className="max-w-xl text-base text-slate-600">
              Send us a pre-filled WhatsApp message about {group.title} and ask for the standard options and a quotation.
            </p>
            <a
              href={getWhatsAppUrl(inquiryMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg"
              id={`quote-${group.id}`}
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              Send direct WhatsApp quote request
            </a>
          </div>
        </div>
      </section>

      {group.showPropertyTypes && <PropertyTypes />}

      {/* The other service pages */}
      <section className="bg-slate-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <h2 className="font-heading mb-8 text-center text-2xl font-bold tracking-tight text-navy-950">
            Other services
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherGroups.map((other) => (
              <a
                key={other.id}
                href={serviceUrl(other.id)}
                className="card group flex items-start gap-4 p-6 text-left"
                id={`other-service-${other.id}`}
              >
                <div className="shrink-0 rounded-xl bg-gold-50 p-3 text-gold-700">
                  <Icon name={other.iconName} size={20} />
                </div>
                <div className="flex-1">
                  <span className="block font-heading text-lg font-semibold tracking-tight text-navy-950 transition-colors group-hover:text-gold-700">
                    {other.title}
                  </span>
                  <span className="mt-1 block text-base leading-snug text-slate-600">{other.tagline}</span>
                </div>
                <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-gold-700" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
