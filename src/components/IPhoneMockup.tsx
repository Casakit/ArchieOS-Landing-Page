import React from 'react';
import iphoneScreen from '@/assets/iphone-hero-screen.png';

const IPhoneMockup: React.FC = () => {
  return (
    <div className="relative w-full max-w-sm animate-float">
      {/* iPhone Frame */}
      <div className="relative bg-device-frame rounded-[3rem] p-2 shadow-2xl">
        {/* Screen */}
        <div className="relative bg-black rounded-[2.8rem] overflow-hidden">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-20" />
          
          {/* Status Bar */}
          <div className="absolute top-0 left-0 right-0 h-11 flex items-center justify-between px-8 z-10">
            <div className="flex items-center">
              <span className="text-white text-xs font-medium">9:41</span>
            </div>
            <div className="flex items-center gap-1">
              <svg className="w-4 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
              <svg className="w-4 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M17.778 8.222c-4.296-4.296-11.26-4.296-15.556 0A1 1 0 01.808 6.808c5.076-5.077 13.308-5.077 18.384 0a1 1 0 01-1.414 1.414zM14.95 11.05a7 7 0 00-9.9 0 1 1 0 01-1.414-1.414 9 9 0 0112.728 0 1 1 0 01-1.414 1.414zM12.12 13.88a3 3 0 00-4.242 0 1 1 0 01-1.415-1.415 5 5 0 017.072 0 1 1 0 01-1.415 1.415zM9 16a1 1 0 011-1v0a1 1 0 110 2v0a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
              <svg className="w-6 h-3 text-white" fill="currentColor" viewBox="0 0 24 12">
                <rect x="1" y="3" width="18" height="6" rx="1" />
                <rect x="20" y="4.5" width="2" height="3" rx="0.5" />
                <rect x="2" y="4" width="16" height="4" />
              </svg>
            </div>
          </div>
          
          {/* Screen Content */}
          <div className="relative aspect-[9/19.5] overflow-hidden">
            <img 
              src={iphoneScreen} 
              alt="Educational app interface" 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Home Indicator */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full" />
        </div>
        
        {/* Side Buttons */}
        <div className="absolute -right-1 top-28 w-1 h-8 bg-device-frame rounded-r-lg" />
        <div className="absolute -right-1 top-40 w-1 h-12 bg-device-frame rounded-r-lg" />
        <div className="absolute -right-1 top-56 w-1 h-12 bg-device-frame rounded-r-lg" />
        <div className="absolute -left-1 top-48 w-1 h-16 bg-device-frame rounded-l-lg" />
      </div>
    </div>
  );
};

export default IPhoneMockup;