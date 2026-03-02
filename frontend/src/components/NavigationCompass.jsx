import React from 'react';
import { ArrowUp, ArrowRight, ArrowDown, ArrowLeft, Space } from 'lucide-react';

const NavigationCompass = ({ currentSection, sections }) => {
  const arrowMap = {
    'home': { icon: ArrowUp, position: 'top-0 left-1/2 -translate-x-1/2' },
    'works': { icon: ArrowRight, position: 'right-0 top-1/2 -translate-y-1/2' },
    'about': { icon: ArrowDown, position: 'bottom-0 left-1/2 -translate-x-1/2' },
    'skills': { icon: ArrowLeft, position: 'left-0 top-1/2 -translate-y-1/2' },
    'contact': { icon: Space, position: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <div className="bg-gray-900/90 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 shadow-2xl">
        <div className="relative w-32 h-32">
          {sections.map((section) => {
            const Arrow = arrowMap[section.id]?.icon;
            const isActive = currentSection === section.id;
            
            return (
              <div
                key={section.id}
                className={`absolute ${arrowMap[section.id]?.position} transition-all duration-300`}
              >
                {Arrow && (
                  <div
                    className={`p-2 rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'bg-cyan-500 text-white scale-110 shadow-lg shadow-cyan-500/50'
                        : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                    }`}
                  >
                    <Arrow size={20} />
                  </div>
                )}
              </div>
            );
          })}
          
          {/* Center indicator */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-cyan-500 rounded-full animate-pulse"></div>
        </div>
        
        {/* Current section label */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Current</p>
          <p className="text-sm font-semibold text-white capitalize">{currentSection}</p>
        </div>
      </div>
      
      {/* Hint text */}
      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">Use arrow keys to navigate</p>
      </div>
    </div>
  );
};

export default NavigationCompass;