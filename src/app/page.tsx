import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Benefits from "@/components/sections/Benefits";
import HowItWorks from "@/components/sections/HowItWorks";
import TestimonialsAndSocialProof from "@/components/sections/TestimonialsAndSocialProof";
import Pricing from "@/components/sections/Pricing";
import Integrations from "@/components/sections/Integrations";
import FAQ from "@/components/sections/FAQ";
import LeadForm from "@/components/sections/LeadForm";
import Footer from "@/components/sections/Footer";
import CookieBanner from "@/components/sections/CookieBanner";
import ScrollToTop from "@/components/ui/ScrollToTop";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <HowItWorks />
        <TestimonialsAndSocialProof />
        <Pricing />
        <Integrations />
        <FAQ />
        <LeadForm />
      </main>
      <Footer />
      <CookieBanner />
      <ScrollToTop />
    </>
  );
}
