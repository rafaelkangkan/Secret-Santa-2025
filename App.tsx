import React, { useState } from 'react';
import GiftBox from './components/GiftBox';
import MainContent from './components/MainContent';

const App: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const handleOpen = () => {
    // Start the transition
    setIsOpen(true);
    // Delay showing content to allow for a potential unboxing animation (css transition)
    // For now, we just switch after a small delay to simulate "opening"
    setTimeout(() => {
      setShowContent(true);
    }, 800);
  };

  return (
    <div className="antialiased min-h-screen relative overflow-hidden bg-cream-bg">
      {/* Background decoration always present */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-5">
         <svg width="100%" height="100%">
            <pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="2" className="text-bengali-red" fill="currentColor" />
            </pattern>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)" />
         </svg>
      </div>

      {!showContent ? (
        <div className={`fixed inset-0 z-50 transition-all duration-1000 ease-in-out ${isOpen ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100'}`}>
          <GiftBox onOpen={handleOpen} />
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000">
           <MainContent />
        </div>
      )}
    </div>
  );
};

export default App;