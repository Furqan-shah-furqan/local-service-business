"use client";

import { Contact } from "@/components/Contact";
import { DemoCustomizer } from "@/components/DemoCustomizer";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { FloatingContact } from "@/components/FloatingContact";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Reveal } from "@/components/Reveal";
import { ServiceArea } from "@/components/ServiceArea";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { Testimonials } from "@/components/Testimonials";
import { TrustBar } from "@/components/TrustBar";
import { WhyChooseUs } from "@/components/WhyChooseUs";

export function BusinessSite() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Reveal><Services /></Reveal>
        <Reveal><WhyChooseUs /></Reveal>
        <Stats />
        <Reveal><HowItWorks /></Reveal>
        <Reveal><Gallery /></Reveal>
        <Reveal><Testimonials /></Reveal>
        <Reveal><ServiceArea /></Reveal>
        <Reveal><FAQ /></Reveal>
        <FinalCTA />
        <Reveal><Contact /></Reveal>
      </main>
      <Footer />
      <FloatingContact />
      <DemoCustomizer />
    </>
  );
}
