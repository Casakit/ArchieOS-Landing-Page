import React from 'react';
import FeatureCarousel from './FeatureCarousel';

const ProductShowcase: React.FC = () => {

  return (
    <section id="product-showcase" className="bg-muted/30 px-6 py-20">
      {/* Header copy stays within content width */}
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 max-w-4xl">
            What ArchieOS Does
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
            From listing to close, ArchieOS handles the work: paperwork & e‑sign, MLS drafts, showings, legal packages, 
            SkySlope compliance, client communications, tracking sheets, and calendar follow‑ups.
          </p>
        </div>
      </div>

      {/* Full‑bleed carousel */}
      <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen">
        <FeatureCarousel />
      </div>
    </section>
  );
};

export default ProductShowcase;