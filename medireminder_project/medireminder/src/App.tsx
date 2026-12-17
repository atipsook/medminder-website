// DocSage - Medicine Reminder App Landing Page
// A modern, responsive landing page built with React and Tailwind CSS

import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Privacy from './pages/Privacy';

function App() {
  const isPrivacy = window.location.pathname.replace(/\/+$/, '') === '/privacy';

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-white focus:text-primary focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Top navbar — desktop only (hidden on mobile, replaced by BottomNav) */}
      <Navbar />

      {/* Main content — extra bottom padding on mobile to clear the bottom nav */}
      {isPrivacy ? (
        <Privacy />
      ) : (
        <main id="main" className="pb-0 md:pb-0">
          <Hero />
          <Features />
          <HowItWorks />
          <Benefits />
          <FAQ />
        </main>
      )}

      <Footer />

      {/* Bottom navigation — mobile only (md:hidden inside component) */}
      <BottomNav />
    </div>
  );
}

export default App;
