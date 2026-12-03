import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { m, AnimatePresence } from "motion/react";
import { CONTACT_EMAIL, SERVICE_GROUPS } from "../data";
import { isCurrentPage, isServicesPage, pageUrl, serviceUrl } from "../links";
import Icon from "./Icon";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(isServicesPage());

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Escape closes the services dropdown
  useEffect(() => {
    if (!servicesOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [servicesOpen]);

  // Links get a gold underline that grows on hover and stays on the open page
  const desktopLinkClass = (active: boolean) =>
    `relative text-sm font-medium transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:rounded-full after:bg-gold-400 after:transition-all after:duration-300 ${
      active ? "text-white after:w-full" : "text-white/75 after:w-0 hover:text-white hover:after:w-full"
    }`;

  const mobileLinkClass = (active: boolean) =>
    `block border-b border-white/10 py-4 text-xl font-semibold tracking-tight transition-colors ${
      active ? "text-gold-300" : "text-white hover:text-gold-300"
    }`;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "border-b border-white/10 bg-navy-950/80 py-3 backdrop-blur-xl"
            : "bg-transparent py-5"
        }`}
        id="navbar"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">

          {/* Brand: the logo tile and the name, large enough to read at a glance */}
          <a
            href={pageUrl()}
            className="group flex items-center gap-3 md:gap-4"
            id="brand-logo"
          >
            <img src="/favicon.svg" alt="" width="56" height="56" className="h-12 w-12 shrink-0 md:h-14 md:w-14" />
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-extrabold tracking-wider text-white transition-colors group-hover:text-gold-300 md:text-3xl lg:text-4xl">
                JAI HIND
              </span>
              <span className="mt-1.5 text-sm font-medium text-gold-300 md:text-base">
                NRI Properties
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
            <a href={pageUrl()} className={desktopLinkClass(isCurrentPage(""))} id="nav-item-home">
              Home
            </a>

            {/* Services dropdown: opens on hover, click or keyboard focus */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesOpen(false);
              }}
            >
              <button
                type="button"
                onClick={() => setServicesOpen(true)}
                aria-haspopup="true"
                aria-expanded={servicesOpen}
                aria-controls="services-dropdown"
                className={`${desktopLinkClass(isServicesPage())} flex cursor-pointer items-center`}
                id="nav-item-services"
              >
                Services
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <m.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full w-[24rem] pt-4"
                    id="services-dropdown"
                  >
                    <div className="rounded-2xl bg-navy-950/95 p-2 shadow-2xl ring-1 ring-white/10 backdrop-blur-xl">
                      {SERVICE_GROUPS.map((group) => (
                        <a
                          key={group.id}
                          href={serviceUrl(group.id)}
                          className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-white/5"
                          id={`nav-service-${group.id}`}
                        >
                          <div className="shrink-0 rounded-lg bg-gold-500/15 p-2 text-gold-300">
                            <Icon name={group.iconName} size={18} />
                          </div>
                          <div className="text-left">
                            <span className="block text-sm font-semibold text-white transition-colors group-hover:text-gold-300">
                              {group.title}
                            </span>
                            <span className="mt-0.5 block text-[13px] leading-snug text-slate-400">
                              {group.tagline}
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            <a href={pageUrl("about")} className={desktopLinkClass(isCurrentPage("about"))} id="nav-item-about">
              About us
            </a>
            <a href={pageUrl("ourworks")} className={desktopLinkClass(isCurrentPage("ourworks"))} id="nav-item-works">
              Our works
            </a>
            <a href={pageUrl("contact")} className={desktopLinkClass(isCurrentPage("contact"))} id="nav-item-contact">
              Contact
            </a>
          </nav>

          {/* Right Side CTA Button */}
          <div className="hidden items-center lg:flex">
            <a
              href={pageUrl("contact")}
              className="btn btn-primary btn-sm"
              id="cta-navbar-btn"
            >
              Get free consultation
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white hover:text-gold-300 focus:outline-none lg:hidden"
            aria-label="Toggle Menu"
            id="mobile-menu-hamburger"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer (AnimatePresence) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <m.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 overflow-y-auto bg-navy-950 pt-24 lg:hidden"
            id="mobile-navigation-overlay"
          >
            <div className="flex flex-col px-8 pb-12">
              <a href={pageUrl()} className={mobileLinkClass(isCurrentPage(""))} id="mobile-nav-home">
                Home
              </a>

              {/* Services open and close like an accordion */}
              <div className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  aria-expanded={mobileServicesOpen}
                  className={`flex w-full cursor-pointer items-center justify-between py-4 text-xl font-semibold tracking-tight transition-colors ${
                    isServicesPage() ? "text-gold-300" : "text-white hover:text-gold-300"
                  }`}
                  id="mobile-nav-services"
                >
                  Services
                  <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence initial={false}>
                  {mobileServicesOpen && (
                    <m.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col pb-3 pl-3">
                        {SERVICE_GROUPS.map((group) => (
                          <a
                            key={group.id}
                            href={serviceUrl(group.id)}
                            className="py-3 text-base text-slate-300 transition-colors hover:text-gold-300"
                            id={`mobile-nav-service-${group.id}`}
                          >
                            {group.title}
                          </a>
                        ))}
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>

              <a href={pageUrl("about")} className={mobileLinkClass(isCurrentPage("about"))} id="mobile-nav-about">
                About us
              </a>
              <a href={pageUrl("ourworks")} className={mobileLinkClass(isCurrentPage("ourworks"))} id="mobile-nav-works">
                Our works
              </a>
              <a href={pageUrl("contact")} className={mobileLinkClass(isCurrentPage("contact"))} id="mobile-nav-contact">
                Contact
              </a>

              <div className="flex flex-col gap-6 pt-8">
                <a
                  href={pageUrl("contact")}
                  className="btn btn-primary btn-lg w-full"
                  id="mobile-cta-btn"
                >
                  Get free consultation
                </a>

                {/* Clean Contact Details Hint for Mobile Drawer */}
                <div className="border-t border-white/10 pt-6 text-center text-sm text-slate-500">
                  <p>Inquiries: {CONTACT_EMAIL}</p>
                  <p className="mt-1">Message us on WhatsApp any time</p>
                </div>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
