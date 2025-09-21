import React from 'react';
import FeatureCarousel from './FeatureCarousel';

const ProductShowcase: React.FC = () => {

  return (
    <section id="product-showcase" className="bg-background px-6 py-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 max-w-4xl">
            The thousand cuts that are killing your business.
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
            It's not one big problem—it's the death by a thousand cuts. Every missed lead, every scattered system, 
            every hour spent on admin instead of selling. The chaos compounds until you're drowning in your own success.
          </p>
        </div>

        {/* Feature Carousel */}
        <FeatureCarousel />
      </div>
    </section>
  );
};

export default ProductShowcase;