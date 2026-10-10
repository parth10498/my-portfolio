import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import InteractiveApiConsole from './components/InteractiveApiConsole';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';
import Toast from './components/Toast';
import { portfolioData } from './data/portfolioData';
import { ArrowUp } from 'lucide-react';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('parth_portfolio_theme') || 'dark';
  });
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('parth_portfolio_theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      {/* Navigation */}
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenPalette={setIsPaletteOpen}
        portfolioData={portfolioData}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero 
          portfolioData={portfolioData} 
          onShowToast={showToast} 
          onOpenPalette={() => setIsPaletteOpen(true)}
        />

        {/* About Section */}
        <About 
          portfolioData={portfolioData} 
        />

        {/* Skills Section */}
        <Skills 
          portfolioData={portfolioData} 
        />

        {/* Experience Section */}
        <Experience 
          portfolioData={portfolioData} 
        />

        {/* Projects Section (Unique Bento Grid & Interactive Simulators) */}
        <Projects 
          portfolioData={portfolioData} 
          onShowToast={showToast} 
        />

        {/* Interactive API Console */}
        <InteractiveApiConsole 
          portfolioData={portfolioData} 
          onShowToast={showToast} 
        />

        {/* Contact Section */}
        <Contact 
          portfolioData={portfolioData} 
          onShowToast={showToast} 
        />
      </main>

      {/* Footer */}
      <Footer 
        portfolioData={portfolioData} 
        onScrollTop={scrollToTop} 
      />

      {/* Printable / Viewable Resume Modal */}
      {isResumeOpen && (
        <ResumeModal 
          portfolioData={portfolioData} 
          onClose={() => setIsResumeOpen(false)} 
        />
      )}

      {/* Quick Command Palette (Ctrl + K) */}
      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={setIsPaletteOpen}
        portfolioData={portfolioData}
        onOpenResume={() => setIsResumeOpen(true)}
        onShowToast={showToast}
      />

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="back-to-top-btn"
          aria-label="Scroll back to top"
          title="Back to Top"
        >
          <ArrowUp size={20} />
        </button>
      )}

      {/* Toast Notification */}
      <Toast message={toastMessage} />
    </div>
  );
}
