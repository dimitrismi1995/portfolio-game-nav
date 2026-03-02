import React, { useState, useEffect } from 'react';
import './App.css';
import { Toaster } from './components/ui/sonner';
import NavigationCompass from './components/NavigationCompass';
import Home from './components/sections/Home';
import Works from './components/sections/Works';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';
import { portfolioData } from './data/mock';

function App() {
  const sections = ['home', 'works', 'about', 'skills', 'contact'];
  const [currentSection, setCurrentSection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Arrow key navigation handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Prevent navigation during transitions
      if (isTransitioning) return;

      let newSection = currentSection;

      switch (e.key) {
        case 'ArrowUp':
          // Up arrow goes to Home
          newSection = 0;
          break;
        case 'ArrowRight':
          // Right arrow goes to Works
          newSection = 1;
          break;
        case 'ArrowDown':
          // Down arrow goes to About
          newSection = 2;
          break;
        case 'ArrowLeft':
          // Left arrow goes to Skills
          newSection = 3;
          break;
        case ' ':
          // Spacebar goes to Contact
          e.preventDefault();
          newSection = 4;
          break;
        default:
          return;
      }

      if (newSection !== currentSection) {
        setIsTransitioning(true);
        setCurrentSection(newSection);
        setTimeout(() => setIsTransitioning(false), 600);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSection, isTransitioning]);

  // Render the current section
  const renderSection = () => {
    switch (currentSection) {
      case 0:
        return <Home />;
      case 1:
        return <Works />;
      case 2:
        return <About />;
      case 3:
        return <Skills />;
      case 4:
        return <Contact />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="App min-h-screen bg-black overflow-hidden">
      {/* Section transition wrapper */}
      <div
        className={`transition-all duration-600 ease-in-out ${
          isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        }`}
      >
        {renderSection()}
      </div>

      {/* Navigation compass */}
      <NavigationCompass
        currentSection={sections[currentSection]}
        sections={portfolioData.navigation.sections}
      />

      {/* Toast notifications */}
      <Toaster />

      {/* Keyboard shortcuts help (optional) */}
      <div className="fixed top-8 left-8 z-40">
        <div className="bg-gray-900/90 backdrop-blur-sm border border-gray-700 rounded-lg px-4 py-3 shadow-xl">
          <p className="text-sm font-semibold text-white mb-2">Keyboard Navigation</p>
          <div className="space-y-1 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-cyan-400">↑</kbd>
              <span>Home</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-cyan-400">→</kbd>
              <span>Works</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-cyan-400">↓</kbd>
              <span>About</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-cyan-400">←</kbd>
              <span>Skills</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-cyan-400">Space</kbd>
              <span>Contact</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;