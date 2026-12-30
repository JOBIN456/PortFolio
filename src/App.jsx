import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  // Sections below the first screen fade up as they scroll into view.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const sections = [...document.querySelectorAll('.section')];
    const watcher = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove('is-waiting');
          watcher.unobserve(entry.target);
        }),
      { rootMargin: '0px 0px -12% 0px' }
    );
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top < window.innerHeight * 0.88) return;
      section.classList.add('is-waiting');
      watcher.observe(section);
    });
    return () => {
      watcher.disconnect();
      sections.forEach((section) => section.classList.remove('is-waiting'));
    };
  }, []);

  return (
    <>
      <Navbar />
      <main className="page">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
