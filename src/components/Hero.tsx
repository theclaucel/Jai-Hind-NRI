import React from "react";
import { ArrowRight, MessageSquare, ChevronDown, Video, HardHat, Handshake } from "lucide-react";
import { m } from "motion/react";
import { getWhatsAppUrl } from "../data";
import HeroBackdrop from "./HeroBackdrop";
import { pageUrl } from "../links";

// What sets the company apart, in three short claims shown as glass cards under the buttons
const PROOFS = [
  { icon: Video, title: "Weekly video proof", text: "Sent to your WhatsApp" },
  { icon: HardHat, title: "In-house engineers", text: "Our own team on site" },
  { icon: Handshake, title: "No middlemen", text: "You deal with us directly" },
];

export default function Hero() {
  const message = "Hello Jai Hind NRI Properties! I want to request a free consultation regarding my property care in Tamil Nadu.";
  const whatsappUrl = getWhatsAppUrl(message);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-navy-950 pb-36 pt-40 md:pt-44"
    >
      {/* Background: Tamil Nadu's famous places, one after another, under dark overlays that keep the text readable */}
      <HeroBackdrop />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/70 to-navy-950/30"></div>
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy-950/60 to-transparent"></div>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy-950 to-transparent"></div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">

        {/* Core Message Details */}
        <div className="max-w-4xl text-left" id="hero-left-content">
          <m.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-5xl font-bold leading-[1.05] tracking-tight text-balance text-white sm:text-6xl lg:text-7xl"
          >
            We protect & manage{" "}
            <span className="font-accent text-gold-300">your property investments</span>{" "}
            in Tamil Nadu
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl"
          >
            Whether it is a house, apartment, commercial building, industrial shed or vacant land,{" "}
            <strong className="font-medium text-gold-200">Jai Hind NRI Properties</strong> helps maintain, repair
            and monitor your valuable properties securely while you are away from India.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href={pageUrl("about")}
              className="btn btn-primary btn-lg group"
              id="hero-about-btn"
            >
              About our company
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-dark btn-lg"
              id="hero-whatsapp-btn"
            >
              <MessageSquare className="h-4 w-4 text-emerald-400" />
              Contact on WhatsApp
            </a>
          </m.div>

          {/* Three proof points as glass cards: the icon sits above the words, and beside them on a wide screen. The short line under each title is left out on a phone. */}
          <m.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            aria-label="What sets us apart"
            className="mt-12 grid max-w-3xl grid-cols-3 gap-2.5 sm:gap-3"
          >
            {PROOFS.map(({ icon: ProofIcon, title, text }) => (
              <li
                key={title}
                className="flex flex-col items-start gap-2.5 rounded-2xl bg-white/[0.07] p-3 ring-1 ring-white/15 backdrop-blur-md sm:gap-3 sm:p-4 lg:flex-row lg:items-center lg:gap-3.5 lg:px-4 lg:py-3.5"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gold-500/20 text-gold-300 ring-1 ring-gold-300/20 sm:h-11 sm:w-11">
                  <ProofIcon className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
                </span>
                <span className="text-left">
                  <span className="block text-[13px] font-semibold leading-snug text-white sm:text-sm">{title}</span>
                  <span className="mt-0.5 hidden text-xs leading-snug text-white/60 sm:block">{text}</span>
                </span>
              </li>
            ))}
          </m.ul>
        </div>
      </div>

      {/* Scroll cue to the Tamil Nadu section */}
      <a
        href="#tamil-nadu"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-sm text-white/70 transition-colors hover:text-white"
        id="hero-discover-link"
      >
        <span>See where we work</span>
        <m.span animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
          <ChevronDown className="h-5 w-5" />
        </m.span>
      </a>
    </section>
  );
}
