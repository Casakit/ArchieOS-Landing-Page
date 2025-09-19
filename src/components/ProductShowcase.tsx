import React from 'react';
import { Bell, Link2, Clock, MessageSquare, Mail, Calendar, AlertCircle, X, Database, Users, FileText, Zap, AlertTriangle, Timer, Phone } from 'lucide-react';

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

        {/* Grid container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Lost Leads Card */}
          <div className="relative w-full h-[750px] bg-gradient-to-br from-red-500 to-orange-500 rounded-3xl overflow-hidden p-6 flex flex-col shadow-2xl">
            {/* Visual section - 70% */}
            <div className="flex-1 relative flex items-center justify-center">
              {/* Large notification bubbles stacked vertically */}
              <div className="relative w-full h-full flex flex-col items-center justify-center gap-8">
                <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-6 animate-bounce">
                  <Bell className="w-16 h-16 text-white" />
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-6 animate-bounce delay-100">
                  <MessageSquare className="w-16 h-16 text-white" />
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-3xl p-6 animate-bounce delay-200">
                  <Phone className="w-16 h-16 text-white" />
                </div>
                
                {/* Floating missed notifications */}
                <div className="absolute top-10 right-4 bg-red-600/80 rounded-full px-3 py-1">
                  <span className="text-white text-xs font-bold">5 missed</span>
                </div>
                <div className="absolute bottom-20 left-4 bg-red-600/80 rounded-full px-3 py-1">
                  <span className="text-white text-xs font-bold">12 waiting</span>
                </div>
              </div>

              {/* Decorative blur */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
            </div>

            {/* Text section - 30% */}
            <div className="h-[225px] flex flex-col justify-end">
              <h3 className="text-white text-4xl font-bold mb-3">Lost Leads</h3>
              <p className="text-white/90 text-lg mb-4">
                Contacts slip away while you're busy
              </p>
              
              {/* Compact stats */}
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-white/80" />
                    <span className="text-white/80 text-xs">Missed calls</span>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-white/80" />
                    <span className="text-white/80 text-xs">Unread emails</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scattered Systems Card */}
          <div className="relative w-full h-[750px] bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl overflow-hidden p-6 flex flex-col shadow-2xl">
            {/* Visual section - 70% */}
            <div className="flex-1 relative flex items-center justify-center">
              {/* Large interconnected system visualization */}
              <div className="relative w-full h-full">
                {/* Central nodes */}
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 bg-white/20 backdrop-blur-sm rounded-2xl p-5">
                  <Database className="w-12 h-12 text-white" />
                </div>
                <div className="absolute top-1/2 left-1/4 bg-white/20 backdrop-blur-sm rounded-2xl p-5">
                  <Users className="w-12 h-12 text-white" />
                </div>
                <div className="absolute top-1/2 right-1/4 bg-white/20 backdrop-blur-sm rounded-2xl p-5">
                  <Calendar className="w-12 h-12 text-white" />
                </div>
                <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 bg-white/20 backdrop-blur-sm rounded-2xl p-5">
                  <FileText className="w-12 h-12 text-white" />
                </div>

                {/* Broken connections */}
                <svg className="absolute inset-0" width="100%" height="100%">
                  <line x1="50%" y1="25%" x2="25%" y2="50%" stroke="white" strokeOpacity="0.3" strokeWidth="3" strokeDasharray="8,8" />
                  <line x1="50%" y1="25%" x2="75%" y2="50%" stroke="white" strokeOpacity="0.3" strokeWidth="3" strokeDasharray="8,8" />
                  <line x1="25%" y1="50%" x2="50%" y2="75%" stroke="white" strokeOpacity="0.3" strokeWidth="3" strokeDasharray="8,8" />
                  <line x1="75%" y1="50%" x2="50%" y2="75%" stroke="white" strokeOpacity="0.3" strokeWidth="3" strokeDasharray="8,8" />
                </svg>

                {/* Central disconnection warning */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-500/90 rounded-full p-5 animate-pulse">
                  <X className="w-10 h-10 text-white" />
                </div>

                {/* Additional floating elements */}
                <div className="absolute top-10 left-6 bg-white/10 backdrop-blur-sm rounded-xl p-3">
                  <Zap className="w-6 h-6 text-yellow-300" />
                </div>
                <div className="absolute bottom-20 right-6 bg-white/10 backdrop-blur-sm rounded-xl p-3">
                  <AlertTriangle className="w-6 h-6 text-orange-300" />
                </div>
              </div>

              {/* Decorative blur */}
              <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
            </div>

            {/* Text section - 30% */}
            <div className="h-[225px] flex flex-col justify-end">
              <h3 className="text-white text-4xl font-bold mb-3">Scattered Systems</h3>
              <p className="text-white/90 text-lg mb-4">
                Your tools don't talk to each other
              </p>
              
              {/* Compact stats */}
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                  <span className="text-white text-2xl font-bold">7+</span>
                  <span className="text-white/70 text-xs block">Different tools</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                  <span className="text-white text-2xl font-bold">0</span>
                  <span className="text-white/70 text-xs block">Integration</span>
                </div>
              </div>
            </div>
          </div>

          {/* Time Drain Card */}
          <div className="relative w-full h-[750px] bg-gradient-to-br from-gray-900 to-black rounded-3xl overflow-hidden p-6 flex flex-col shadow-2xl">
            {/* Visual section - 70% */}
            <div className="flex-1 relative flex items-center justify-center">
              {/* Large clock visualization */}
              <div className="relative">
                <Clock className="w-48 h-48 text-white/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-white text-5xl font-bold">24/7</div>
                    <div className="text-red-400 text-sm mt-2">NON-STOP</div>
                  </div>
                </div>
                
                {/* Orbiting time indicators */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-red-500/80 rounded-full px-4 py-2 animate-pulse">
                  <span className="text-white text-sm font-bold">URGENT</span>
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-orange-500/80 rounded-full px-4 py-2 animate-pulse delay-100">
                  <span className="text-white text-sm font-bold">OVERDUE</span>
                </div>
                <div className="absolute top-1/2 -left-8 transform -translate-y-1/2 bg-yellow-500/80 rounded-full px-4 py-2 animate-pulse delay-200">
                  <span className="text-white text-sm font-bold">ASAP</span>
                </div>
                <div className="absolute top-1/2 -right-8 transform -translate-y-1/2 bg-red-600/80 rounded-full px-4 py-2 animate-pulse delay-300">
                  <span className="text-white text-sm font-bold">NOW</span>
                </div>
              </div>

              {/* Additional time stress elements */}
              <div className="absolute top-10 left-6 flex items-center gap-2 text-white/60">
                <Timer className="w-5 h-5" />
                <span className="text-xs">Ticking away...</span>
              </div>

              {/* Decorative blur */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-red-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl" />
            </div>

            {/* Text section - 30% */}
            <div className="h-[225px] flex flex-col justify-end">
              <h3 className="text-white text-4xl font-bold mb-3">Time Drain</h3>
              <p className="text-white/90 text-lg mb-4">
                Admin work steals your selling time
              </p>
              
              {/* Compact time breakdown */}
              <div className="space-y-2">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-white/70 text-xs">Admin tasks</span>
                    <span className="text-white font-bold">60%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full w-3/5 bg-red-500 rounded-full" />
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-white/70 text-xs">Selling time</span>
                    <span className="text-white font-bold">40%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full w-2/5 bg-green-500 rounded-full" />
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

export default ProductShowcase;