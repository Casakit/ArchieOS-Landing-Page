import React from 'react';
import { Zap, BarChart3, Clock, Globe2, Smartphone, MapPin, TrendingUp, Users, Calendar, CheckCircle } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  return (
    <section className="bg-background px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            The Result
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transform your business with complete control, time freedom, and location independence.
          </p>
        </div>

        {/* Grid Layout for Tall Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1: Control */}
          <div className="bg-gradient-to-b from-blue-500/10 via-blue-500/5 to-indigo-500/10 rounded-3xl overflow-hidden border border-border/50 min-h-[650px] flex flex-col">
            {/* Visual Content - Top 70% */}
            <div className="relative flex-1 p-8 flex items-center justify-center">
              {/* Dashboard Visualization */}
              <div className="relative w-full flex flex-col items-center justify-center h-full">
                {/* Floating Icon */}
                <div className="absolute top-4 right-4 bg-gradient-to-br from-blue-500 to-indigo-500 text-white rounded-full p-3 shadow-lg">
                  <Zap className="w-6 h-6" />
                </div>
                
                {/* Main Dashboard */}
                <div className="bg-card/80 backdrop-blur rounded-2xl shadow-2xl p-6 border border-border/50 w-full max-w-xs">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      <span className="text-sm font-medium text-foreground">Dashboard</span>
                    </div>
                    <TrendingUp className="w-5 h-5 text-blue-500" />
                  </div>

                  {/* Metrics */}
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <BarChart3 className="w-5 h-5 text-blue-500" />
                        <span className="text-2xl font-bold text-foreground">94%</span>
                      </div>
                      <div className="text-xs text-muted-foreground">Lead Conversion</div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <Users className="w-5 h-5 text-indigo-500" />
                        <span className="text-2xl font-bold text-foreground">247</span>
                      </div>
                      <div className="text-xs text-muted-foreground">Active Clients</div>
                    </div>
                  </div>

                  {/* Activity Indicators */}
                  <div className="mt-6 space-y-2">
                    <div className="flex items-center gap-2 p-2 bg-background/50 rounded-lg">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                      <span className="text-xs text-muted-foreground">Live tracking</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-background/50 rounded-lg">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
                      <span className="text-xs text-muted-foreground">Auto-sync active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content - Bottom 30% */}
            <div className="p-8 pt-0">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent mb-3">
                Control
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every lead, task, and deal in one unified system. Your entire business orchestrated perfectly.
              </p>
            </div>
          </div>

          {/* Card 2: Time */}
          <div className="bg-gradient-to-b from-emerald-500/10 via-emerald-500/5 to-green-500/10 rounded-3xl overflow-hidden border border-border/50 min-h-[650px] flex flex-col">
            {/* Visual Content - Top 70% */}
            <div className="relative flex-1 p-8 flex items-center justify-center">
              {/* Time Visualization */}
              <div className="relative w-full flex flex-col items-center justify-center h-full">
                {/* Time Saved Badge */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-gradient-to-br from-emerald-500 to-green-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  +10 hrs/week
                </div>
                
                {/* Clock Center */}
                <div className="relative w-48 h-48 mb-8">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-green-500/20 rounded-full animate-pulse"></div>
                  <div className="absolute inset-3 bg-card/80 backdrop-blur rounded-full border border-border/50 flex items-center justify-center">
                    <Clock className="w-20 h-20 text-emerald-500" />
                  </div>
                  
                  {/* Rotating indicators */}
                  <div className="absolute inset-0 animate-[spin_10s_linear_infinite]">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-emerald-500 rounded-full"></div>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-green-500 rounded-full"></div>
                  </div>
                </div>

                {/* Automated Tasks Grid */}
                <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
                  <div className="bg-card/60 backdrop-blur rounded-lg p-3 border border-border/30">
                    <Calendar className="w-5 h-5 text-emerald-500 mb-2" />
                    <div className="text-xs font-medium text-foreground">Auto-schedule</div>
                    <div className="text-xs text-muted-foreground mt-1">24/7</div>
                  </div>
                  <div className="bg-card/60 backdrop-blur rounded-lg p-3 border border-border/30">
                    <CheckCircle className="w-5 h-5 text-green-500 mb-2" />
                    <div className="text-xs font-medium text-foreground">Smart AI</div>
                    <div className="text-xs text-muted-foreground mt-1">Active</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content - Bottom 30% */}
            <div className="p-8 pt-0">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-green-500 bg-clip-text text-transparent mb-3">
                Time
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Reclaim hours every day. Automated workflows handle the repetitive while you focus on growth.
              </p>
            </div>
          </div>

          {/* Card 3: Freedom */}
          <div className="bg-gradient-to-b from-purple-500/10 via-purple-500/5 to-pink-500/10 rounded-3xl overflow-hidden border border-border/50 min-h-[650px] flex flex-col">
            {/* Visual Content - Top 70% */}
            <div className="relative flex-1 p-8 flex items-center justify-center">
              {/* Freedom Visualization */}
              <div className="relative w-full flex flex-col items-center justify-center h-full">
                {/* Globe Container */}
                <div className="relative w-48 h-48 mb-8">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full animate-pulse"></div>
                  <div className="absolute inset-3 bg-card/80 backdrop-blur rounded-full border border-border/50 flex items-center justify-center">
                    <Globe2 className="w-20 h-20 text-purple-500" />
                  </div>
                  
                  {/* Orbiting Location Pins */}
                  <div className="absolute inset-0 animate-[spin_20s_linear_infinite]">
                    <div className="absolute top-2 right-4">
                      <MapPin className="w-5 h-5 text-pink-500" />
                    </div>
                    <div className="absolute bottom-8 left-2">
                      <MapPin className="w-5 h-5 text-purple-500" />
                    </div>
                    <div className="absolute top-1/2 right-0">
                      <MapPin className="w-4 h-4 text-pink-400" />
                    </div>
                  </div>
                </div>

                {/* Device Access */}
                <div className="flex items-center gap-4">
                  <div className="bg-card/60 backdrop-blur rounded-lg p-4 border border-border/30">
                    <Smartphone className="w-8 h-8 text-purple-500" />
                  </div>
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-lg px-4 py-2 shadow-lg">
                    <span className="text-sm font-bold">Work Anywhere</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content - Bottom 30% */}
            <div className="p-8 pt-0">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent mb-3">
                Freedom
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your business in your pocket. Work from beaches, mountains, or home - true location independence.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;