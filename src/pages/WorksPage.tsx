import React from "react";
import { pageUrl } from "../links";
import Layout from "../components/Layout";
import PageBanner from "../components/PageBanner";
import { CaseStudySection, BeforeAfterSection } from "../components/CaseStudies";
import CtaBand from "../components/CtaBand";

// Project stories and before-and-after photos from src/works.ts.
export default function WorksPage() {
  return (
    <Layout>
      <PageBanner
        title="Our works"
        description="See how we helped a property owner in Valasaravakkam, Chennai, and explore before-and-after photos of our renovation and repair work in Tamil Nadu."
        eyebrow="Jai Hind NRI Properties"
        image="images/banner/works"
        crumbs={[{ label: "Home", href: pageUrl() }, { label: "Our works" }]}
      />

      <CaseStudySection />
      <BeforeAfterSection />

      <CtaBand
        title="Have a project in mind?"
        text="Tell us about your property and what you want done, on WhatsApp or through the contact page."
      />
    </Layout>
  );
}
