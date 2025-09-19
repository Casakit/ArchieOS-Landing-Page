import React from 'react';
import IPhoneMockup from './IPhoneMockup';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
      <div className="max-w-7xl w-full">
        {/* Headline */}
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
            <span className="text-foreground">The End of</span>
            <br />
            <span className="relative inline-block mt-2">
              <span className="relative z-10 text-foreground px-8 py-3">
                Chaos.
              </span>
              <span className="absolute inset-0 bg-highlight rounded-full scale-110 -rotate-1" />
            </span>
          </h1>
        </div>

        {/* iPhone Mockup */}
        <div className="flex justify-center animate-fade-in animation-delay-300">
          <IPhoneMockup />
        </div>

        {/* Subheadline - moved below iPhone */}
        <div className="text-center mt-16 animate-fade-in animation-delay-300">
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Run your business from your text messages.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;