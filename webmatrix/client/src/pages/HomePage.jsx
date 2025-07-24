import React from "react";
import HeroSection from "../components/Home/HeroSection";
import FeaturesSection from "../components/Home/FeaturesSection";
import TestimonialsSection from "../components/Home/TestimonialsSection";
import PricingSection from "../components/Home/PricingSection";
import FAQSection from "../components/Home/FaqSection";
// import CTASection from "../components/Home/CallToAction";
import CTASection from "../components/Home/CtaSection";
import Footer from "../components/Home/Footer";

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </>
  );
};

export default HomePage;
