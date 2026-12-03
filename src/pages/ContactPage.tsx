import React from "react";
import { pageUrl } from "../links";
import Layout from "../components/Layout";
import PageBanner from "../components/PageBanner";
import ContactSection from "../components/ContactSection";

export default function ContactPage() {
  return (
    <Layout>
      <PageBanner
        title="Contact Us"
        description="Send us your property details, or start a conversation on WhatsApp."
        eyebrow="Get in Touch"
        image="images/banner/contact"
        crumbs={[{ label: "Home", href: pageUrl() }, { label: "Contact" }]}
      />
      <ContactSection />
    </Layout>
  );
}
