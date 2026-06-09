// MediReminder - Medicine Reminder App Landing Page
// A modern, responsive landing page built with React and Tailwind CSS

import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      {/* Top navbar — desktop only (hidden on mobile, replaced by BottomNav) */}
      <Navbar />

      {/* Main content — extra bottom padding on mobile to clear the bottom nav */}
      <main className="pb-0 md:pb-0">
        <Hero />
        <Features />
        <HowItWorks />
        <Benefits />
        <Testimonials />
        <FAQ />
      </main>

      <Footer />

      {/* Bottom navigation — mobile only (md:hidden inside component) */}
      <BottomNav />
    </div>
  );
}

export default App;
