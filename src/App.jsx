import { useEffect, useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { useStore } from './store';
import Cursor from './components/Cursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Background from './components/Background';
import CommandPalette from './components/CommandPalette';
import Toast from './components/Toast';
import Lenis from 'lenis';

// Sections
import Home from './sections/Home';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Certifications from './sections/Certifications';
import Testimonials from './sections/Testimonials';
import Resume from './sections/Resume';
import Contact from './sections/Contact';
import Footer from './components/Footer';

function App() {
  const { theme, hasLoaded } = useStore();

  useEffect(() => {
    // Apply theme
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <Router>
      <div className="relative min-h-screen bg-background text-foreground overflow-hidden">
        {!hasLoaded && <Loader />}

        {hasLoaded && (
          <>
            <Cursor />
            <Background />
            <Navbar />
            <CommandPalette />
            <Toast />

            <main className="relative z-10 w-full flex flex-col items-center justify-center">
              <Home />
              <About />
              <Skills />
              <Experience />
              <Projects />
              <Certifications />
              <Testimonials />
              <Resume />
              <Contact />
              <Footer />
            </main>
          </>
        )}
      </div>
    </Router>
  );
}

export default App;
