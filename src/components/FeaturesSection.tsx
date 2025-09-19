import React from 'react';
import { Music, Users, Headphones } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  return (
    <section className="bg-background px-6 py-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Innovation meets experience.
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Every feature we create is designed to enhance your life. From entertainment that brings people together, 
            to productivity tools that help you achieve more, we're constantly pushing boundaries to deliver 
            experiences that matter.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Music Feature */}
          <div className="bg-gradient-to-br from-red-500 to-pink-600 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-white/80 text-sm mb-4">Apple Music Sing</p>
              <h3 className="text-3xl font-bold mb-4 leading-tight">
                It's not<br />
                karaoke.<br />
                It's way<br />
                better.
              </h3>
              <div className="mt-8">
                <Music className="w-12 h-12 text-white/80" />
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>

          {/* Shared Listening */}
          <div className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-white/80 text-sm mb-4">Shared Listening</p>
              <h3 className="text-3xl font-bold mb-4 leading-tight">
                Get your<br />
                friends in<br />
                the mix.
              </h3>
              <div className="mt-8 flex -space-x-4">
                <div className="w-12 h-12 rounded-full bg-white/20 border-2 border-white flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <div className="w-12 h-12 rounded-full bg-white/30 border-2 border-white flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <div className="w-12 h-12 rounded-full bg-white/40 border-2 border-white flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>

          {/* Classical Music */}
          <div className="bg-gradient-to-br from-rose-500 to-orange-600 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-white/80 text-sm mb-4">Apple Music Classical</p>
              <h3 className="text-3xl font-bold mb-4 leading-tight">
                The definitive<br />
                classical<br />
                music app.
              </h3>
              <div className="mt-8">
                <Headphones className="w-12 h-12 text-white/80" />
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