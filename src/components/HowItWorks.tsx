import React from "react";
import { HOW_IT_WORKS_STEPS } from "../data";

// Four steps from the first message to the finished work (the steps are HOW_IT_WORKS_STEPS in data.ts).
// Not on any page at the moment: it was taken off the home page at the owner's request on 2026-11-23. To bring it back, add
// <HowItWorks /> to src/pages/HomePage.tsx between HomeServices and HomeFaq.
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-slate-50 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">How it works</span>
          <h2 className="section-title mt-4">
            Four simple steps, <span className="font-accent text-gold-700">all handled from abroad</span>
          </h2>
          <p className="section-lead mx-auto mt-6 max-w-2xl">
            You do not need to be in Tamil Nadu at any point. From the first message to the finished work, everything happens by phone and WhatsApp.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li
              key={step.stepNumber}
              id={`how-step-${step.stepNumber}`}
              className="rounded-3xl bg-white p-8 text-left shadow-sm ring-1 ring-slate-900/5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-950 text-lg font-bold text-gold-300">
                {step.stepNumber}
              </span>
              <h3 className="font-heading mt-7 text-xl font-semibold tracking-tight text-navy-950">{step.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
