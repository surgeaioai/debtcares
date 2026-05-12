import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ChaosSection from "./components/ChaosSection";
import ProblemSection from "./components/ProblemSection";
import Solutions from "./components/Solutions";
import ProcessTimeline from "./components/ProcessTimeline";
import SocialProof from "./components/SocialProof";
import Testimonials from "./components/Testimonials";
import Comparison from "./components/Comparison";
import LeadForm from "./components/LeadForm";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import Effects from "./components/Effects";

export default function Home() {
  return (
    <>
      <Effects />
      <Navbar />
      <main className="relative">
        <Hero />
        <ChaosSection />
        <ProblemSection />
        <Solutions />
        <ProcessTimeline />
        <SocialProof />
        <Testimonials />
        <Comparison />
        <LeadForm />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
