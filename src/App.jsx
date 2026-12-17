import React from 'react';
import './styles/index.css';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import About from './components/About';
import WhatWeCover from './components/WhatWeCover';
import Packages from './components/Packages';
import HowItWorks from './components/HowItWorks';
import Samples from './components/Samples';
import Testimonials from './components/Testimonials';
import Terms from './components/Terms';
import ThankYou from './components/ThankYou';
import Footer from './components/Footer';
import BookingPopup from './components/BookingPopup';
import SmoothScroll from './components/SmoothScroll';
import ServiceAreas from './components/ServiceAreas';
import HyderabadLanding from './components/HyderabadLanding';
import FAQ from './components/FAQ';
import FloatingContact from './components/FloatingContact';
import ImpactStats from './components/ImpactStats';
import PageGlow from './components/PageGlow';
import './styles/LayoutBalance.css';
import './styles/Atmosphere.css';

function App() {
  const currentPath = window.location.pathname.replace(/\/$/, '');
  const isHyderabadLanding = currentPath === '/reel-shooting-hyderabad' || currentPath === '/reel-shooting-hyderabad.html';

  return (
    <HelmetProvider>
      <div className="App">
        <PageGlow />
        <SmoothScroll />
        <BookingPopup />
        {isHyderabadLanding ? (
          <HyderabadLanding />
        ) : (
          <>
            <Navbar />
            <div id="hero">
              <Hero />
            </div>
            <ImpactStats />
            <Samples />
            <Packages />
            <WhyChooseUs />
            <Testimonials />
            <HowItWorks />
            <WhatWeCover />
            <ServiceAreas />
            <About />
            <FAQ />
            <Terms />
            <ThankYou />
            <Footer />
          </>
        )}
        <FloatingContact />
      </div>
    </HelmetProvider>
  );
}

export default App;
