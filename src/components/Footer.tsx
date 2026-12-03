import React from "react";
import { ArrowUp, Mail, Phone, MapPin } from "lucide-react";
import { CONTACT_ADDRESS_LINES, CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_2, SERVICE_GROUPS } from "../data";
import { pageUrl, serviceUrl } from "../links";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: pageUrl() },
    { label: "About us", href: pageUrl("about") },
    { label: "Our works", href: pageUrl("ourworks") },
    { label: "Contact", href: pageUrl("contact") },
  ];

  return (
    <footer className="bg-navy-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-20 md:px-12">

        {/* Upper Footer section */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-12">

          {/* Logo brand and message column */}
          <div className="flex flex-col items-start text-left lg:col-span-4">
            <div className="mb-6 flex cursor-pointer items-center gap-4" onClick={scrollToTop}>
              <img src="/favicon.svg" alt="" width="56" height="56" className="h-12 w-12 shrink-0 md:h-14 md:w-14" />
              <div className="flex flex-col leading-none">
                <span className="text-3xl font-extrabold tracking-wider text-white lg:text-4xl">
                  JAI HIND
                </span>
                <span className="mt-1.5 text-base font-medium text-gold-300">
                  NRI Properties
                </span>
              </div>
            </div>

            <p className="max-w-sm text-base leading-relaxed text-slate-400">
              Premium physical on-ground property protection, maintenance, and civil engineering inspections for NRI real estate investments. We are your eyes, ears, and local guardians inside Tamil Nadu.
            </p>
          </div>

          {/* Quick links columns */}
          <div className="flex flex-col items-start text-left lg:col-span-2">
            <h4 className="mb-5 text-sm font-semibold text-white">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                    id={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service pages columns */}
          <div className="flex flex-col items-start text-left lg:col-span-3">
            <h4 className="mb-5 text-sm font-semibold text-white">
              Services
            </h4>
            <ul className="space-y-3 text-sm">
              {SERVICE_GROUPS.map((group) => (
                <li key={group.id}>
                  <a
                    href={serviceUrl(group.id)}
                    className="transition-colors hover:text-white"
                    id={`footer-service-${group.id}`}
                  >
                    {group.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* HQ Offices and legal coordinates Column */}
          <div className="flex flex-col items-start text-left lg:col-span-3">
            <h4 className="mb-5 text-sm font-semibold text-white">
              Our office
            </h4>

            <div className="space-y-4 text-sm leading-relaxed">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>
                  {CONTACT_ADDRESS_LINES.join(", ")}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <span>{CONTACT_PHONE} / {CONTACT_PHONE_2}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Lower copyright section */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-sm sm:flex-row">
          <p className="text-center text-slate-500 sm:text-left">
            &copy; {currentYear} Jai Hind NRI Properties Private Limited. All Rights Reserved.
          </p>

          <p className="text-center text-slate-500">
            Developed by{' '}
            <a
              href="https://www.claucel.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gold-300 transition-colors hover:text-white"
            >
              Claucel
            </a>
          </p>

          <div className="flex items-center gap-4">
            {/* Scroll to Top button */}
            <button
              onClick={scrollToTop}
              className="cursor-pointer rounded-full bg-white/5 p-2.5 text-slate-300 transition hover:-translate-y-0.5 hover:bg-gold-500 hover:text-navy-950"
              aria-label="Back to top"
              id="footer-scroll-top-btn"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
