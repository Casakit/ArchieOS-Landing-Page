import React from 'react';
import ipadScreen from '@/assets/ipad-screen.jpg';

const IPadMockup: React.FC = () => {
  return (
    <div className="relative w-full max-w-4xl animate-float">
      {/* iPad Frame */}
      <div className="relative bg-device-frame rounded-[2.5rem] p-4 shadow-2xl">
        {/* Screen Bezel */}
        <div className="relative bg-device-screen rounded-[2rem] p-3">
          {/* Status Bar */}
          <div className="absolute top-0 left-0 right-0 h-7 bg-device-screen rounded-t-[2rem] flex items-center justify-between px-6 z-10">
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-gray-400">9:41 AM</span>
              <span className="text-[10px] text-gray-400">Tue Apr 1</span>
            </div>
            <div className="flex items-center gap-1">
              <svg className="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
              <svg className="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M17.778 8.222c-4.296-4.296-11.26-4.296-15.556 0A1 1 0 01.808 6.808c5.076-5.077 13.308-5.077 18.384 0a1 1 0 01-1.414 1.414zM14.95 11.05a7 7 0 00-9.9 0 1 1 0 01-1.414-1.414 9 9 0 0112.728 0 1 1 0 01-1.414 1.414zM12.12 13.88a3 3 0 00-4.242 0 1 1 0 01-1.415-1.415 5 5 0 017.072 0 1 1 0 01-1.415 1.415zM9 16a1 1 0 011-1v0a1 1 0 110 2v0a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
              <div className="flex items-center gap-0.5">
                <span className="text-[10px] text-gray-400">100%</span>
                <svg className="w-4 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <rect x="1" y="6" width="14" height="8" rx="1" />
                  <rect x="16" y="8" width="2" height="4" rx="0.5" />
                  <rect x="2" y="7" width="12" height="6" />
                </svg>
              </div>
            </div>
          </div>
          
          {/* Screen Content */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] mt-7">
            <img 
              src={ipadScreen} 
              alt="Educational app interface" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-600 rounded-full" />
        
        {/* Camera */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-700 rounded-full" />
      </div>
    </div>
  );
};

export default IPadMockup;