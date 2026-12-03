import React from "react";
import { Coins, Target, Zap } from "lucide-react";

// The company's way of working: three things every job is measured against, each starting with E
const PRINCIPLES = [
  {
    id: "economy",
    first: "E",
    rest: "conomy",
    icon: Coins,
    text: "Good work at a fair cost. We plan materials, labour and visits with care, so you pay for what your property really needs, and you know the cost before the work begins.",
  },
  {
    id: "efficiency",
    first: "E",
    rest: "fficiency",
    icon: Zap,
    text: "The right work, done on time. Visits are scheduled, jobs are organised and progress is reported, so repairs and projects do not drag on while you are abroad.",
  },
  {
    id: "effectiveness",
    first: "E",
    rest: "ffectiveness",
    icon: Target,
    text: "Results that last. We look for the cause of a problem and not only the symptom, and we check that the work has done what you asked for.",
  },
];

export default function ThreeE() {
  return (
    <section id="three-e" className="relative overflow-hidden bg-navy-950 py-24 md:py-32">
      <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:26px_26px]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_20%_0%,rgba(197,168,128,0.14),transparent_70%)]"></div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow eyebrow-dark">How we work</span>
          <h2 className="font-heading mt-4 text-3xl font-bold tracking-tight text-balance text-white md:text-4xl lg:text-5xl">
            The <span className="font-accent text-gold-300">3E</span> way of working
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
            Every job we take on is measured against three things: economy, efficiency and effectiveness.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-3">
          {PRINCIPLES.map((item) => {
            const PrincipleIcon = item.icon;
            return (
              <div
                key={item.id}
                id={`three-e-${item.id}`}
                className="flex flex-col rounded-3xl bg-white/[0.05] p-8 text-left ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.08] md:p-10"
              >
                <span className="mb-8 inline-flex self-start rounded-2xl bg-gold-500/15 p-3 text-gold-300">
                  <PrincipleIcon className="h-6 w-6" />
                </span>
                <h3 className="font-heading text-2xl font-bold tracking-tight text-white">
                  <span className="text-gold-300">{item.first}</span>
                  {item.rest}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-white/70">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
