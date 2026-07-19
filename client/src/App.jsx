import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useDocumentTitle } from './hooks/useDocumentTitle';

import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

// Home page sections (above the fold loaded eagerly)
import Hero from './components/Hero/Hero';
import Story from './components/Story/Story';

// Lazy-load below-the-fold sections
const FeaturedWork = lazy(() => import('./components/FeaturedWork/FeaturedWork'));
const Experience = lazy(() => import('./components/Experience/Experience'));
const TechStack = lazy(() => import('./components/TechStack/TechStack'));
const Recognition = lazy(() => import('./components/Recognition/Recognition'));
const Connect = lazy(() => import('./components/Connect/Connect'));

// Lazy-load pages
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));

// Loading fallback
const Loader = () => (
  <div className="flex justify-center items-center min-h-[40vh]" role="status" aria-label="Loading">
    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-[var(--accent-soft)]" />
  </div>
);

// Home — single-page scrolling experience
const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo) {
      const id = location.state.scrollTo;
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      window.history.replaceState({}, document.title);
      return () => clearTimeout(timer);
    }
  }, [location]);

  return (
    <>
      <Hero />
      <Story />
      <Suspense fallback={<Loader />}>
        <FeaturedWork />
        <Experience />
        <TechStack />
        <Recognition />
        <Connect />
      </Suspense>
    </>
  );
};

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function AppContent() {
  useDocumentTitle();

  return (
    <div className="relative min-h-screen flex flex-col">
      <div className="noise-overlay" />
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow">
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
