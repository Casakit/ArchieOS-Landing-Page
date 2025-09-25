import React from 'react';
import { Music, Users, Headphones, BarChart3, Clock, MapPin, Zap, Globe, Calendar } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  return (
    <section className="bg-background px-6 py-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            The job changed. The tools didn’t.
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            The local expert is gone. Your territory is bigger than ever, so you live in your car. You can’t log into
            portals or fill PDFs at 60 km/h. You can talk, you can text, you can leave a voice memo—then everything else
            waits until 2 a.m. The job should be prospecting and doing deals, but the industry turned you into a
            marketer, designer, and compliance officer. It’s death by a thousand small requests, all day.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="flex flex-col gap-8">
          {/* Control Feature - Visual on Right */}
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl overflow-hidden">
            <div className="flex flex-col lg:flex-row min-h-[400px]">
              {/* Text Content */}
              <div className="flex-1 p-12 flex flex-col justify-center text-white">
                <h3 className="text-5xl font-bold mb-6 leading-tight">Always in the car</h3>
                <p className="text-white/90 text-xl leading-relaxed">Bigger territory than ever. You can talk, text, and leave voice memos—not log into portals or fill PDFs on the road.</p>
              </div>
              
              {/* Visual Content */}
              <div className="flex-1 relative bg-gradient-to-br from-white/10 to-transparent p-12 flex items-center justify-center">
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Dashboard Visualization */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                      <div className="bg-white/20 backdrop-blur rounded-2xl p-6 transform -rotate-3">
                        <BarChart3 className="w-8 h-8 text-white mb-3" />
                        <div className="h-2 bg-white/40 rounded mb-2"></div>
                        <div className="h-2 bg-white/30 rounded w-3/4"></div>
                      </div>
                      <div className="bg-white/20 backdrop-blur rounded-2xl p-6 transform rotate-3">
                        <Zap className="w-8 h-8 text-white mb-3" />
                        <div className="h-2 bg-white/40 rounded mb-2"></div>
                        <div className="h-2 bg-white/30 rounded w-2/3"></div>
                      </div>
                      <div className="bg-white/20 backdrop-blur rounded-2xl p-6 transform rotate-2">
                        <Music className="w-8 h-8 text-white mb-3" />
                        <div className="h-2 bg-white/40 rounded mb-2"></div>
                        <div className="h-2 bg-white/30 rounded w-5/6"></div>
                      </div>
                      <div className="bg-white/20 backdrop-blur rounded-2xl p-6 transform -rotate-2">
                        <Calendar className="w-8 h-8 text-white mb-3" />
                        <div className="h-2 bg-white/40 rounded mb-2"></div>
                        <div className="h-2 bg-white/30 rounded w-3/4"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Time Feature - Visual on Left */}
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl overflow-hidden">
            <div className="flex flex-col lg:flex-row-reverse min-h-[400px]">
              {/* Text Content */}
              <div className="flex-1 p-12 flex flex-col justify-center text-white">
                <h3 className="text-5xl font-bold mb-6 leading-tight">Desktop tools in a mobile job</h3>
                <p className="text-white/90 text-xl leading-relaxed">Portals, PDFs, and spreadsheets were built for desks. Every “one more tool” slows you down when you’re not at one.</p>
              </div>
              
              {/* Visual Content */}
              <div className="flex-1 relative bg-gradient-to-bl from-white/10 to-transparent p-12 flex items-center justify-center">
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Clock Visualization */}
                  <div className="relative">
                    <div className="w-48 h-48 rounded-full border-4 border-white/30 flex items-center justify-center">
                      <Clock className="w-24 h-24 text-white" />
                    </div>
                    {/* Floating time saved indicators */}
                    <div className="absolute -top-4 -right-4 bg-white/20 backdrop-blur rounded-full px-4 py-2 text-white font-semibold">
                      +3h saved
                    </div>
                    <div className="absolute -bottom-4 -left-4 bg-white/20 backdrop-blur rounded-full px-4 py-2 text-white font-semibold">
                      +5h freed
                    </div>
                    <div className="absolute top-1/2 -right-8 bg-white/20 backdrop-blur rounded-full px-4 py-2 text-white font-semibold">
                      +2h gained
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Freedom Feature - Visual on Right */}
          <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl overflow-hidden">
            <div className="flex flex-col lg:flex-row min-h-[400px]">
              {/* Text Content */}
              <div className="flex-1 p-12 flex flex-col justify-center text-white">
                <h3 className="text-5xl font-bold mb-6 leading-tight">A thousand little tasks</h3>
                <p className="text-white/90 text-xl leading-relaxed">Reschedules, vendors, docs, compliance, follow‑ups. None of it makes money; all of it steals time from prospecting and deals.</p>
              </div>
              
              {/* Visual Content */}
              <div className="flex-1 relative bg-gradient-to-br from-white/10 to-transparent p-12 flex items-center justify-center">
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* World Map Visualization */}
                  <div className="relative">
                    <Globe className="w-32 h-32 text-white/40" />
                    {/* Location pins */}
                    <div className="absolute top-0 left-1/4 animate-pulse">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div className="absolute bottom-1/4 right-0 animate-pulse" style={{ animationDelay: '0.5s' }}>
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div className="absolute top-1/3 right-1/4 animate-pulse" style={{ animationDelay: '1s' }}>
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    {/* Device mockups */}
                    <div className="absolute -bottom-8 -right-8 bg-white/20 backdrop-blur rounded-2xl p-4 transform rotate-6">
                      <Headphones className="w-8 h-8 text-white" />
                    </div>
                    <div className="absolute -top-8 -left-8 bg-white/20 backdrop-blur rounded-2xl p-4 transform -rotate-6">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;