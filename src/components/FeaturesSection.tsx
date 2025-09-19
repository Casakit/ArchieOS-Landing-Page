import React from 'react';
import { Music, Users, Headphones } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  return (
    <section className="bg-background px-6 py-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            What if everything just worked?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Imagine a world where your business runs itself. Where every lead is captured, 
            every follow-up happens, and you have time for what matters.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="flex flex-col gap-6 max-w-4xl mx-auto">
          {/* Control Feature */}
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-white/80 text-sm mb-4">Outcome #1</p>
              <h3 className="text-3xl font-bold mb-4 leading-tight">
                Control
              </h3>
              <p className="text-white/90 text-lg leading-relaxed">
                Everything in one place, nothing falls through. Your entire business 
                orchestrated from a single conversation thread.
              </p>
              <div className="mt-8">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <Music className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>

          {/* Time Feature */}
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-white/80 text-sm mb-4">Outcome #2</p>
              <h3 className="text-3xl font-bold mb-4 leading-tight">
                Time
              </h3>
              <p className="text-white/90 text-lg leading-relaxed">
                Get hours back every day for what matters. Focus on relationships, 
                not repetitive tasks.
              </p>
              <div className="mt-8">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>

          {/* Freedom Feature */}
          <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-white/80 text-sm mb-4">Outcome #3</p>
              <h3 className="text-3xl font-bold mb-4 leading-tight">
                Freedom
              </h3>
              <p className="text-white/90 text-lg leading-relaxed">
                Work from anywhere, anytime, on your terms. Your business follows you, 
                not the other way around.
              </p>
              <div className="mt-8">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <Headphones className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;