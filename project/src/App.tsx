import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Gallery from './components/Gallery';
import CTABlock from './components/CTABlock';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white font-geometric">
      <Header />
      <Hero />
      <TrustStrip />
      <Services />
      <Pricing />
      <Gallery />
      <CTABlock 
        id="cta-mid"
        headline="Ready for your car to shine again?"
        buttonText="Book Now — Limited spots this week"
      />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTABlock 
        id="cta-footer"
        headline="Your car deserves the showroom look."
        subheadline="Book in under 60 seconds — same-day availability."
        buttonText="Book Now"
      />
      <Footer />
    </div>
  );
}

export default App;