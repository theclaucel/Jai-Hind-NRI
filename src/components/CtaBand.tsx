import React from "react";
import { ArrowRight, MessageSquare } from "lucide-react";
import { getWhatsAppUrl } from "../data";
import { pageUrl } from "../links";

interface CtaBandProps {
  title: string;
  text: string;
}

// Closing call to action: the contact page or a WhatsApp chat. A navy card on a white section, so it stays apart from the footer.
export default function CtaBand({ title, text }: CtaBandProps) {
  const whatsappUrl = getWhatsAppUrl("Hello Jai Hind NRI Properties! I would like to know more about caring for my property in Tamil Nadu.");

  return (
    <section className="bg-white pb-24 md:pb-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="rounded-3xl bg-gradient-to-br from-navy-900 to-navy-950 px-8 py-12 md:px-16 md:py-16">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl text-left">
              <h2 className="font-heading text-3xl font-bold tracking-tight text-balance text-white md:text-4xl">{title}</h2>
              <p className="mt-3 text-base leading-relaxed text-white/70 md:text-lg">{text}</p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={pageUrl("contact")}
                className="btn btn-primary btn-lg group"
                id="cta-band-contact-btn"
              >
                Contact us
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark btn-lg"
                id="cta-band-whatsapp-btn"
              >
                <MessageSquare className="h-4 w-4 text-emerald-400" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
