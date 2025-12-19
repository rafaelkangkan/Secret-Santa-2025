import React from 'react';
import { Utensils, Flame, MapPin, Heart, Moon, Coffee, Gem } from 'lucide-react';

const MainContent: React.FC = () => {
  // PLACEHOLDER: Edit this letter content before deploying/printing QR code
  const LETTER_CONTENT = `
    Hey Akrity!

    This is my first Secret Santa at KPMG; however, being a new joiner, it does make things tough since I don’t know many people around here. Even if I did, I wouldn’t know their likes and dislikes in just a few weeks. The cherry on top is that I am gifting someone who lives in an entirely another city, haha. A handful of texts and a short call weren’t enough.

    Therefore, I had to do some digging and stalking. Don’t worry, I didn’t go too hard on that, but I could see that you love travelling, your skincare, and food. Now here’s the thing: someone with such a huge following online (I hope I got the right account, lol), it became hard for me to think of a good gift. I could have given you a skincare box and called it a day, but you probably get a ton of them very frequently, so I had to get my thinking cap on. So here is an assortment of a few things I could think of. It consists of things I think would be beneficial to you, while I did add a personal touch to it, conveying things I enjoy myself as well. I hope you enjoy these and have a great time this holiday!
  `;

  return (
    <div className="min-h-screen bg-cream-bg text-gray-800 overflow-y-auto pb-20">
      
      {/* Header Image / Hero */}
      <div className="relative h-72 md:h-96 w-full overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1512909006721-3d6018887383?q=80&w=1000&auto=format&fit=crop" 
          alt="Christmas Decoration" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cream-bg via-transparent to-black/30"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col items-center justify-end h-full text-center pb-12">
          <h2 className="text-5xl md:text-6xl font-script text-bengali-red drop-shadow-md mb-2">Happy Holidays</h2>
          <div className="w-24 h-1.5 bg-gold-accent mx-auto rounded-full shadow-md"></div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-6 space-y-12 -mt-10 relative z-10">
        
        {/* The Letter Section */}
        <div className="bg-white p-8 rounded-lg shadow-xl border-t-4 border-gold-accent relative">
           <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-bengali-red text-white p-3 rounded-full shadow-lg">
             <Heart size={24} fill="currentColor" />
           </div>
           <p className="font-sans font-light text-lg leading-relaxed text-gray-700 whitespace-pre-line text-left">
             {LETTER_CONTENT}
           </p>
           <p className="mt-6 text-right font-serif italic text-bengali-red text-xl">- Your Secret Santa</p>
        </div>

        {/* The Gifts Explanation */}
        <div className="space-y-6">
          <h3 className="text-center font-serif text-3xl text-gray-800 mb-8">The Thought Behind The Gift</h3>
          
          {/* Silk Eye Mask */}
          <div className="flex bg-white rounded-xl overflow-hidden shadow-md transform transition hover:scale-[1.02]">
            <div className="w-1/3 bg-gray-100 flex items-center justify-center text-indigo-900">
               <Moon size={32} />
            </div>
            <div className="w-2/3 p-4">
              <h4 className="font-serif font-bold text-lg mb-1">Silk Eye Mask</h4>
              <p className="text-sm text-gray-600 font-sans">
                A touch of luxury for your travels, ensuring peaceful rest wherever your adventures take you.
              </p>
            </div>
          </div>

          {/* Sea-shore Scented Candle */}
          <div className="flex bg-white rounded-xl overflow-hidden shadow-md transform transition hover:scale-[1.02]">
            <div className="w-1/3 bg-gray-100 flex items-center justify-center text-cyan-600">
               <Flame size={32} />
            </div>
            <div className="w-2/3 p-4">
              <h4 className="font-serif font-bold text-lg mb-1">Sea-Shore Candle</h4>
              <p className="text-sm text-gray-600 font-sans">
                To bring the calming scent of the ocean waves into your space. (Fingers crossed the glass jar survives the journey!)
              </p>
            </div>
          </div>

          {/* Coffee Packets */}
          <div className="flex bg-white rounded-xl overflow-hidden shadow-md transform transition hover:scale-[1.02]">
            <div className="w-1/3 bg-gray-100 flex items-center justify-center text-amber-800">
               <Coffee size={32} />
            </div>
            <div className="w-2/3 p-4">
              <h4 className="font-serif font-bold text-lg mb-1">Assorted Coffee</h4>
              <p className="text-sm text-gray-600 font-sans">
                A box of 10 assorted blends to fuel your mornings with warmth and energy.
              </p>
            </div>
          </div>

          {/* Ramen Package */}
          <div className="flex bg-white rounded-xl overflow-hidden shadow-md transform transition hover:scale-[1.02]">
            <div className="w-1/3 bg-gray-100 flex items-center justify-center text-red-600">
               <Utensils size={32} />
            </div>
            <div className="w-2/3 p-4">
              <h4 className="font-serif font-bold text-lg mb-1">Midnight Ramen Kit</h4>
              <p className="text-sm text-gray-600 font-sans">
                My all-time favorite ramen for late-night cravings, complete with chopsticks and a jar of spicy chilli oil.
              </p>
            </div>
          </div>

          {/* Travel Jewelry Box */}
          <div className="flex bg-white rounded-xl overflow-hidden shadow-md transform transition hover:scale-[1.02]">
            <div className="w-1/3 bg-gray-100 flex items-center justify-center text-pink-600">
               <Gem size={32} />
            </div>
            <div className="w-2/3 p-4">
              <h4 className="font-serif font-bold text-lg mb-1">Travel Jewelry Box</h4>
              <p className="text-sm text-gray-600 font-sans">
                A compact, elegant case to keep your treasures safe and organized while you explore the world.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pt-8 pb-4 opacity-50">
          <div className="flex justify-center gap-4 mb-4">
            <MapPin size={16} />
            <span className="text-xs tracking-widest uppercase">Made with ❤️ for Secret Santa 2025</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContent;