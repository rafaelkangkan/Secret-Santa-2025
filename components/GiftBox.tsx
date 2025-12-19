import React from 'react';
import { Gift } from 'lucide-react';

interface GiftBoxProps {
  onOpen: () => void;
}

const GiftBox: React.FC<GiftBoxProps> = ({ onOpen }) => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-bengali-red text-white z-50">
      <div className="text-center space-y-8 animate-float">
        <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-wider text-gold-accent drop-shadow-md">
          Secret Santa
        </h1>
        <p className="text-lg md:text-xl font-sans font-light opacity-90 tracking-widest uppercase">
          A surprise awaits you
        </p>
        
        <button 
          onClick={onOpen}
          className="group relative inline-flex items-center justify-center p-4 transition-transform hover:scale-105 active:scale-95 focus:outline-none"
        >
          <div className="absolute inset-0 bg-gold-accent rounded-full opacity-20 group-hover:opacity-30 animate-pulse-slow blur-xl"></div>
          <div className="relative bg-white text-bengali-red p-8 rounded-full shadow-2xl border-4 border-gold-accent">
            <Gift size={64} strokeWidth={1} />
          </div>
          <span className="absolute -bottom-12 text-sm font-sans tracking-widest opacity-80">TAP TO OPEN</span>
        </button>
      </div>
      
      {/* Decorative patterns */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/20 to-transparent pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default GiftBox;