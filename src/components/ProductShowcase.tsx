import React from 'react';
import { Bell, Link2, Clock, MessageSquare, Mail, Calendar } from 'lucide-react';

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

        {/* Product Cards - Horizontal Scroll */}
        <div className="flex gap-6 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
          {/* Lost Leads Card */}
          <div className="min-h-[550px] bg-gradient-to-br from-red-500 to-orange-500 text-white rounded-3xl p-10 relative overflow-hidden group min-w-[400px] flex-shrink-0 shadow-2xl">
            {/* Floating notification bubbles in background */}
            <div className="absolute top-10 right-10 opacity-20">
              <div className="w-24 h-24 bg-white/20 rounded-full blur-xl"></div>
            </div>
            <div className="absolute top-32 right-20 opacity-20">
              <div className="w-16 h-16 bg-white/20 rounded-full blur-lg"></div>
            </div>
            <div className="absolute bottom-20 left-10 opacity-20">
              <div className="w-20 h-20 bg-white/20 rounded-full blur-xl"></div>
            </div>
            
            <div className="relative z-10 h-full flex flex-col">
              <div>
                <p className="text-white/70 text-sm font-medium mb-4 uppercase tracking-wider">Problem #1</p>
                <h3 className="text-4xl font-bold mb-6 leading-tight">
                  Lost Leads
                </h3>
                
                <p className="text-white/90 text-lg leading-relaxed max-w-sm">
                  Leads slipping through cracks across multiple platforms. Every missed connection is money left on the table.
                </p>
              </div>
              
              {/* Visual notification stack */}
              <div className="mt-auto space-y-4">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 flex items-center gap-4 transform hover:scale-105 transition-transform">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">17 unread messages</p>
                    <p className="text-sm text-white/70">Facebook Messenger</p>
                  </div>
                  <Bell className="w-5 h-5 text-white/60" />
                </div>
                
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 flex items-center gap-4 transform hover:scale-105 transition-transform">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">43 unopened emails</p>
                    <p className="text-sm text-white/70">Lead inquiries</p>
                  </div>
                  <Bell className="w-5 h-5 text-white/60" />
                </div>
              </div>
            </div>
          </div>

          {/* Scattered Systems Card */}
          <div className="min-h-[550px] bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-3xl p-10 relative overflow-hidden min-w-[400px] flex-shrink-0 shadow-2xl">
            {/* Background network effect */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full">
                <line x1="20%" y1="30%" x2="70%" y2="20%" stroke="white" strokeWidth="2" />
                <line x1="70%" y1="20%" x2="80%" y2="60%" stroke="white" strokeWidth="2" />
                <line x1="80%" y1="60%" x2="30%" y2="80%" stroke="white" strokeWidth="2" />
                <line x1="30%" y1="80%" x2="20%" y2="30%" stroke="white" strokeWidth="2" />
                <circle cx="20%" cy="30%" r="8" fill="white" />
                <circle cx="70%" cy="20%" r="8" fill="white" />
                <circle cx="80%" cy="60%" r="8" fill="white" />
                <circle cx="30%" cy="80%" r="8" fill="white" />
              </svg>
            </div>
            
            <div className="relative z-10 h-full flex flex-col">
              <div>
                <p className="text-white/70 text-sm font-medium mb-4 uppercase tracking-wider">Problem #2</p>
                <h3 className="text-4xl font-bold mb-6 leading-tight">
                  Scattered Systems
                </h3>
                
                <p className="text-white/90 text-lg leading-relaxed max-w-sm">
                  CRM, email, calendar, social—all disconnected. You're a juggler, not an agent.
                </p>
              </div>
              
              {/* Interconnected systems visual */}
              <div className="mt-auto">
                <div className="relative">
                  {/* Center node */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center z-20">
                    <Link2 className="w-8 h-8 text-white" />
                  </div>
                  
                  {/* Orbiting systems */}
                  <div className="relative h-48 w-full">
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white/10 backdrop-blur rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold">CRM</span>
                    </div>
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-white/10 backdrop-blur rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold">EMAIL</span>
                    </div>
                    <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-16 h-16 bg-white/10 backdrop-blur rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold">SOCIAL</span>
                    </div>
                    <div className="absolute top-1/2 right-0 transform -translate-y-1/2 w-16 h-16 bg-white/10 backdrop-blur rounded-full flex items-center justify-center">
                      <Calendar className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Time Drain Card */}
          <div className="min-h-[550px] bg-gradient-to-br from-gray-900 to-black text-white rounded-3xl p-10 relative overflow-hidden min-w-[400px] flex-shrink-0 shadow-2xl">
            {/* Animated clock lines in background */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
              <div className="w-80 h-80 rounded-full border-4 border-white"></div>
            </div>
            
            <div className="relative z-10 h-full flex flex-col">
              <div>
                <p className="text-white/70 text-sm font-medium mb-4 uppercase tracking-wider">Problem #3</p>
                <h3 className="text-4xl font-bold mb-6 leading-tight">
                  Time Drain
                </h3>
                
                <p className="text-white/90 text-lg leading-relaxed max-w-sm">
                  Hours spent on admin instead of selling. Your business runs you, not the other way around.
                </p>
              </div>
              
              {/* Large clock visual */}
              <div className="mt-auto">
                <div className="relative mx-auto w-48 h-48">
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-md rounded-full"></div>
                  <div className="absolute inset-2 bg-white/5 rounded-full"></div>
                  <Clock className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 text-white" />
                  
                  {/* Clock hands */}
                  <div className="absolute top-1/2 left-1/2 w-1 h-20 bg-white origin-bottom transform -translate-x-1/2 rotate-45" style={{ height: '40%' }}></div>
                  <div className="absolute top-1/2 left-1/2 w-0.5 h-16 bg-white/70 origin-bottom transform -translate-x-1/2 -rotate-12" style={{ height: '30%' }}></div>
                </div>
                
                <p className="text-center mt-6 text-xl font-bold text-white/90">
                  6+ hours daily
                </p>
                <p className="text-center text-sm text-white/60">
                  Lost to administrative tasks
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;