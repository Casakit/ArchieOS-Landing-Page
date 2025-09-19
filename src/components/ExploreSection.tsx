import React from 'react';
import { ChevronRight } from 'lucide-react';
import IPhoneMockup from './IPhoneMockup';

const ExploreSection: React.FC = () => {
  return (
    <section className="bg-card px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="flex-1 max-w-xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Explore
              <br />
              iPhone 15 Pro
              <br />
              accessories.
            </h2>
            <button className="flex items-center gap-2 text-primary hover:underline transition-all text-lg font-medium group">
              <span>Shop</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* iPhone Mockup */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="scale-110 lg:scale-125">
              <IPhoneMockup />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;