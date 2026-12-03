import React from "react";
import Layout from "../components/Layout";
import Hero from "../components/Hero";
import TamilNaduHighlights from "../components/TamilNaduHighlights";
import ThreeE from "../components/ThreeE";
import HomeServices from "../components/HomeServices";
import HomeWorksPreview from "../components/HomeWorksPreview";
import HomeFaq from "../components/HomeFaq";
import CtaBand from "../components/CtaBand";

// Home page: the company introduction over a Tamil Nadu photo, our work across Tamil Nadu by kind, the 3E way of working,
// the services, and the questions owners abroad ask
export default function HomePage() {
  return (
    <Layout>
      <Hero />
      <TamilNaduHighlights />
      <ThreeE />
      <HomeServices />
      <HomeWorksPreview />
      <HomeFaq />
      <CtaBand
        title="Have a property back home?"
        text="Tell us where it is and what it needs, on WhatsApp or through the contact page."
      />
    </Layout>
  );
}
