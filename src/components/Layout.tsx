import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloating from "./WhatsAppFloating";

// Shared frame of every page: navigation, the page's own content, footer and the floating WhatsApp button
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-800 selection:bg-gold-500 selection:text-slate-950 font-sans" id="applet-viewport">
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
