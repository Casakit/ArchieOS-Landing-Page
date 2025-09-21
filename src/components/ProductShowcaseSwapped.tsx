import { BarChart3, MessageSquare, Bell, Phone, Database, Users, Calendar, FileText, Clock, TrendingDown } from 'lucide-react';

const ProductShowcaseSwapped = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header with FeaturesSection copy */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            What if everything
            <span className="block text-primary">just worked?</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Imagine a world where your business runs itself. Where every lead is captured, 
            every follow-up happens automatically, and you have time to focus on what matters.
          </p>
        </div>

        {/* Cards with ProductShowcase visuals but solution-oriented descriptions */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Lost Leads Card - now about capturing every lead */}
          <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-destructive/10 to-destructive/5 p-8 transition-all duration-300 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-destructive/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-foreground mb-4">Never Miss a Lead</h3>
              <p className="text-muted-foreground mb-6">
                Every inquiry captured, every opportunity maximized. Your business works 24/7.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 bg-background/50 backdrop-blur-sm rounded-lg p-3">
                  <Bell className="w-5 h-5 text-destructive" />
                  <span className="text-sm text-foreground">Instant notifications</span>
                  <span className="ml-auto text-xs font-bold text-primary">ON</span>
                </div>
                
                <div className="flex items-center gap-3 bg-background/50 backdrop-blur-sm rounded-lg p-3">
                  <MessageSquare className="w-5 h-5 text-destructive" />
                  <span className="text-sm text-foreground">Auto-responses active</span>
                  <span className="ml-auto text-xs font-bold text-primary">100%</span>
                </div>
                
                <div className="flex items-center gap-3 bg-background/50 backdrop-blur-sm rounded-lg p-3">
                  <Phone className="w-5 h-5 text-destructive" />
                  <span className="text-sm text-foreground">Follow-ups scheduled</span>
                  <span className="ml-auto text-xs font-bold text-primary">AUTO</span>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-border/50">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Lead capture rate</span>
                  <span className="text-2xl font-bold text-primary">100%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Scattered Systems Card - now about unified systems */}
          <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-warning/10 to-warning/5 p-8 transition-all duration-300 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-warning/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-foreground mb-4">Everything Connected</h3>
              <p className="text-muted-foreground mb-6">
                One seamless system where everything talks to everything. Perfect harmony.
              </p>
              
              <div className="relative h-48 flex items-center justify-center">
                {/* Central hub with connected systems */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center">
                    <div className="w-12 h-12 bg-primary rounded-full animate-pulse" />
                  </div>
                </div>
                
                {/* Connected icons */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2">
                  <Database className="w-8 h-8 text-warning" />
                  <div className="w-px h-12 bg-primary mx-auto" />
                </div>
                
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
                  <div className="w-px h-12 bg-primary mx-auto" />
                  <Users className="w-8 h-8 text-warning" />
                </div>
                
                <div className="absolute left-0 top-1/2 -translate-y-1/2">
                  <Calendar className="w-8 h-8 text-warning" />
                  <div className="w-12 h-px bg-primary ml-8 -mt-4" />
                </div>
                
                <div className="absolute right-0 top-1/2 -translate-y-1/2">
                  <div className="w-12 h-px bg-primary mr-8 -mt-4" />
                  <FileText className="w-8 h-8 text-warning" />
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-border/50">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">System efficiency</span>
                  <span className="text-2xl font-bold text-primary">100%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Time Drain Card - now about time freedom */}
          <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-info/10 to-info/5 p-8 transition-all duration-300 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-info/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-foreground mb-4">Time to Grow</h3>
              <p className="text-muted-foreground mb-6">
                Focus on what you do best. Let the system handle the rest automatically.
              </p>
              
              <div className="relative h-48 flex items-center justify-center">
                <Clock className="w-32 h-32 text-info/20" />
                
                {/* Positive time indicators */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-24 h-24">
                    <div className="absolute inset-0 rounded-full border-4 border-primary animate-pulse" />
                    <div className="absolute inset-2 rounded-full border-2 border-primary/50" />
                    <TrendingDown className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-primary rotate-180" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Admin tasks</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-1/4 bg-primary" />
                    </div>
                    <span className="text-xs font-bold text-primary">10%</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Growing business</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-primary" />
                    </div>
                    <span className="text-xs font-bold text-primary">90%</span>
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

export default ProductShowcaseSwapped;