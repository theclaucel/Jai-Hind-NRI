import React from "react";
import { MessageSquare } from "lucide-react";
import { m } from "motion/react";
import { getWhatsAppUrl } from "../data";

export default function WhatsAppFloating() {
  const message = "Hello Jai Hind NRI Properties, I am visiting your website and would like to inquire about your premium property care services in Tamil Nadu.";
  const whatsappUrl = getWhatsAppUrl(message);

  return (
    <div className="fixed bottom-4 right-4 z-50 md:bottom-6 md:right-6">
      <m.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex cursor-pointer items-center justify-center rounded-full bg-emerald-500 p-3.5 text-white shadow-lg shadow-emerald-500/30 transition-colors hover:bg-emerald-600 md:p-4"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Contact Jai Hind NRI Properties on WhatsApp"
        id="whatsapp-floating-btn"
      >
        <MessageSquare className="relative z-10 h-6 w-6" />

        {/* Tooltip Label */}
        <span className="pointer-events-none absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-navy-950 px-3 py-1.5 text-sm font-medium text-white opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100">
          Chat with us on WhatsApp
        </span>
      </m.a>
    </div>
  );
}
