import { BarChart3, Clock, Globe, Zap, Music, Calendar, MapPin, Headphones, Users } from 'lucide-react';

const FeaturesSectionSwapped = () => {
  return (
    <section className="py-24 px-6 bg-muted/50">
      <div className="max-w-7xl mx-auto">
        {/* Header with ProductShowcase copy */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            The thousand cuts that are
            <span className="block text-destructive">killing your business</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            It's not one big problem. It's the death by a thousand cuts. Missed calls. 
            Lost emails. Forgotten follow-ups. Each one seems small, but together? 
            They're bleeding your business dry.
          </p>
        </div>

        {/* Cards with FeaturesSection visuals but problem-oriented descriptions */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Control Card - now about lack of control */}
          <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 p-8 transition-all duration-300 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-foreground mb-4">No Control</h3>
              <p className="text-muted-foreground mb-6">
                Your business is running you. Constant firefighting, reactive decisions, and no clear visibility.
              </p>
              
              <div className="relative h-64 flex items-center justify-center">
                {/* Chart visualization showing chaos */}
                <div className="absolute inset-0 flex items-end justify-between px-4 pb-4">
                  <div className="w-8 h-16 bg-destructive/20 rounded-t" />
                  <div className="w-8 h-24 bg-destructive/30 rounded-t" />
                  <div className="w-8 h-12 bg-destructive/20 rounded-t" />
                  <div className="w-8 h-32 bg-destructive/40 rounded-t" />
                  <div className="w-8 h-20 bg-destructive/30 rounded-t" />
                </div>
                
                <BarChart3 className="absolute w-24 h-24 text-primary/20" />
                
                {/* Scattered icons showing lack of control */}
                <div className="absolute top-4 right-4 animate-pulse">
                  <Zap className="w-6 h-6 text-destructive" />
                </div>
                <div className="absolute top-12 left-8 animate-pulse delay-100">
                  <Music className="w-5 h-5 text-destructive/70" />
                </div>
                <div className="absolute bottom-20 right-12 animate-pulse delay-200">
                  <Calendar className="w-6 h-6 text-destructive/60" />
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-border/50">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Business chaos level</span>
                  <span className="text-2xl font-bold text-destructive">HIGH</span>
                </div>
              </div>
            </div>
          </div>

          {/* Time Card - now about time waste */}
          <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/10 to-secondary/5 p-8 transition-all duration-300 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-foreground mb-4">No Time</h3>
              <p className="text-muted-foreground mb-6">
                Drowning in busywork. Hours wasted on repetitive tasks that should be automated.
              </p>
              
              <div className="relative h-64 flex items-center justify-center">
                <Clock className="w-32 h-32 text-secondary/20" />
                
                {/* Time slipping away visualization */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-24 h-24">
                    <div className="absolute inset-0 rounded-full border-4 border-destructive/30 animate-spin" />
                    <div className="absolute inset-2 rounded-full border-2 border-destructive/20 animate-spin" style={{ animationDirection: 'reverse' }} />
                  </div>
                </div>
                
                {/* Time wasted indicators */}
                <div className="absolute top-4 left-4 bg-destructive/10 rounded-lg px-3 py-1">
                  <span className="text-xs font-bold text-destructive">-2 HRS</span>
                </div>
                <div className="absolute bottom-4 right-4 bg-destructive/10 rounded-lg px-3 py-1">
                  <span className="text-xs font-bold text-destructive">-3 HRS</span>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-border/50">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Daily time wasted</span>
                  <span className="text-2xl font-bold text-destructive">5+ HRS</span>
                </div>
              </div>
            </div>
          </div>

          {/* Freedom Card - now about being trapped */}
          <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 p-8 transition-all duration-300 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-foreground mb-4">No Freedom</h3>
              <p className="text-muted-foreground mb-6">
                Chained to your desk. Can't disconnect. Your business can't run without you.
              </p>
              
              <div className="relative h-64 flex items-center justify-center">
                <Globe className="w-32 h-32 text-accent/20" />
                
                {/* Trapped visualization with X marks */}
                <div className="absolute top-8 left-12 text-destructive">
                  <MapPin className="w-6 h-6" />
                  <span className="text-2xl font-bold absolute -top-2 -right-2">×</span>
                </div>
                <div className="absolute bottom-12 right-8 text-destructive">
                  <MapPin className="w-6 h-6" />
                  <span className="text-2xl font-bold absolute -top-2 -right-2">×</span>
                </div>
                <div className="absolute top-1/2 left-4 text-destructive">
                  <MapPin className="w-6 h-6" />
                  <span className="text-2xl font-bold absolute -top-2 -right-2">×</span>
                </div>
                
                {/* Disconnected devices */}
                <div className="absolute bottom-4 left-4 opacity-50">
                  <Headphones className="w-5 h-5 text-muted-foreground line-through" />
                </div>
                <div className="absolute top-4 right-4 opacity-50">
                  <Users className="w-5 h-5 text-muted-foreground line-through" />
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-border/50">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Days off this year</span>
                  <span className="text-2xl font-bold text-destructive">0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSectionSwapped;