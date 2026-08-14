import React from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import WhyChooseUs from './sections/WhyChooseUs';
import Programs from './sections/Programs';
import Trainers from './sections/Trainers';
import Pricing from './sections/Pricing';
import Transformations from './sections/Transformations';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import BMICalculatorSection from './sections/BMICalculatorSection';
import Schedule from './sections/Schedule';
import MobileApp from './sections/MobileApp';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import JoinModal from './components/JoinModal';

export default function App() {
  return (
    <div className="relative min-h-screen bg-bg-dark text-white select-none">
      {/* Interactive Global Elements */}
      <CustomCursor />
      <Navbar />
      <JoinModal />

      {/* Landing Page Sections */}
      <main>
        <Hero />
        <Stats />
        <WhyChooseUs />
        <Programs />
        <Trainers />
        <Pricing />
        <Transformations />
        <Gallery />
        <Testimonials />
        <BMICalculatorSection />
        <Schedule />
        <MobileApp />
        <FAQ />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}