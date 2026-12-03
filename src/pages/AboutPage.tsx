import React from "react";
import { ShieldCheck, MapPin, Building2, Phone, Hammer } from "lucide-react";
import { pageUrl } from "../links";
import Layout from "../components/Layout";
import PageBanner from "../components/PageBanner";
import Trust from "../components/Trust";
import ExploreMore from "../components/ExploreMore";
import CtaBand from "../components/CtaBand";

// The company's own words about itself, from the owner's notes
const COMPANY_FACTS = [
  {
    id: "who",
    icon: Building2,
    title: "Who we are",
    text: "A ten year old NRI property management service company, based in the west of Chennai.",
  },
  {
    id: "contact",
    icon: Phone,
    title: "One point of contact",
    text: "One point of contact for all your consultations and queries.",
  },
  {
    id: "forces",
    icon: ShieldCheck,
    title: "Run by ex-service personnel",
    text: "Formed and run by ex-service personnel, and known for an efficient, result oriented process.",
  },
  {
    id: "work",
    icon: Hammer,
    title: "What we do",
    text: "We carry out all types of repair and renovation work, and build new flats and houses as per your requirement.",
  },
];

// The 3E way of working
const THREE_E = [
  { letter: "E", title: "Economy", text: "Good work at a fair cost, with the cost known before the work begins." },
  { letter: "E", title: "Efficiency", text: "The right work, done on time, with progress reported as it goes." },
  { letter: "E", title: "Effectiveness", text: "Results that last, checked against what you asked for." },
];

export default function AboutPage() {
  return (
    <Layout>
      <PageBanner
        title="About us"
        description="Who we are and how we look after property in Tamil Nadu for owners who live abroad."
        eyebrow="Jai Hind NRI Properties"
        image="images/banner/about"
        crumbs={[{ label: "Home", href: pageUrl() }, { label: "About us" }]}
      />

      {/* Company facts at a glance */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_FACTS.map((fact) => {
              const FactIcon = fact.icon;
              return (
                <div
                  key={fact.id}
                  className="rounded-3xl bg-slate-50 p-7 text-left ring-1 ring-slate-900/5"
                  id={`about-fact-${fact.id}`}
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-gold-700 shadow-sm">
                    <FactIcon className="h-6 w-6" />
                  </div>
                  <h2 className="font-heading text-lg font-semibold tracking-tight text-navy-950">{fact.title}</h2>
                  <p className="mt-2 text-base leading-relaxed text-slate-600">{fact.text}</p>
                </div>
              );
            })}
          </div>

          {/* The 3E strategy and the area we serve */}
          <div className="mt-16 rounded-3xl bg-navy-950 p-8 text-left md:p-12" id="about-3e">
            <div className="max-w-2xl">
              <span className="text-sm font-medium text-gold-300">How we work</span>
              <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
                The <span className="font-accent text-gold-300">3E</span> strategy we follow
              </h2>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {THREE_E.map((item) => (
                <div key={item.title} className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                  <h3 className="font-heading text-xl font-bold tracking-tight text-white">
                    <span className="text-gold-300">E</span>
                    {item.title.slice(1)}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-white/70">{item.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 flex items-center gap-3 border-t border-white/15 pt-8 text-lg text-white/85">
              <MapPin className="h-5 w-5 shrink-0 text-gold-300" />
              We serve all over Tamil Nadu.
            </p>
          </div>
        </div>
      </section>

      <Trust />
      <ExploreMore />
      <CtaBand
        title="Talk to us about your property"
        text="Send us the details of your property and what you need looked after, on WhatsApp or through the contact page."
      />
    </Layout>
  );
}
