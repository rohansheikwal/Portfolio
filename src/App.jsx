import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Work from './components/sections/Work';
import Certifications from './components/sections/Certifications';
import Achievements from './components/sections/Achievements';
import Resume from './components/sections/Resume';
import Contact from './components/sections/Contact';
import ParticleNebula from './components/ParticleNebula';
import ParallaxBackground from './components/ParallaxBackground';
import CustomCursor from './components/CustomCursor';
import TimelineLine from './components/TimelineLine';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Layout wrapper to inject Navbar and Preloader logic
const Layout = ({ children }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [loading]);

  return (
    <>
      <div
        style={{
          opacity: loading ? 0 : 1,
          transition: 'opacity 0.8s ease-in-out',
          visibility: loading ? 'hidden' : 'visible',
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh'
        }}
      >
        <Navbar />
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {children}
        </main>
      </div>
      <Preloader onComplete={() => setLoading(false)} />
    </>
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <CustomCursor />
      <TimelineLine />
      <ParticleNebula />
      <ParallaxBackground />
      <Routes>
        <Route path="/" element={<Layout><Hero /><About /></Layout>} />
        <Route path="/skills" element={<Layout><Skills /></Layout>} />
        <Route path="/projects" element={<Layout><Work /></Layout>} />
        <Route path="/certifications" element={<Layout><Certifications /></Layout>} />
        <Route path="/achievements" element={<Layout><Achievements /></Layout>} />
        <Route path="/resume" element={<Layout><Resume /></Layout>} />
        <Route path="/contact" element={<Layout><Contact /></Layout>} />

        {/* Simple 404 Fallback */}
        <Route path="*" element={
          <Layout>
            <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
              <h1 style={{ fontSize: '4rem', color: 'var(--accent-primary)' }}>404</h1>
              <p>Page not found.</p>
            </div>
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
