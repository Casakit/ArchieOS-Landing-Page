import { BarChart3, Zap, Music, Calendar, Clock, Globe, MapPin, Headphones, Users, TrendingUp, Shield, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';

const FeaturesSection2 = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">When everything works together</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your business runs like a well-oiled machine, and you get back to what you do best.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Control Card */}
          <Card className="relative overflow-hidden h-[400px] border-primary/20 bg-gradient-to-b from-primary/5 to-background">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5" />
            
            <div className="relative z-10 p-8 h-full flex flex-col">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2 text-foreground">Control</h3>
                <p className="text-muted-foreground">
                  Everything in one place. Every lead tracked. Every opportunity maximized.
                </p>
              </div>
              
              <div className="flex-1 relative">
                {/* Visual Elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    {/* Central dashboard icon */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                      <BarChart3 className="w-16 h-16 text-primary" />
                    </div>
                    
                    {/* Orbiting icons */}
                    <div className="absolute top-4 left-8 animate-float">
                      <Zap className="w-8 h-8 text-yellow-500" />
                    </div>
                    <div className="absolute top-4 right-8 animate-float" style={{ animationDelay: '1s' }}>
                      <TrendingUp className="w-8 h-8 text-green-500" />
                    </div>
                    <div className="absolute bottom-8 left-12 animate-float" style={{ animationDelay: '2s' }}>
                      <Calendar className="w-8 h-8 text-blue-500" />
                    </div>
                    <div className="absolute bottom-8 right-12 animate-float" style={{ animationDelay: '1.5s' }}>
                      <Shield className="w-8 h-8 text-purple-500" />
                    </div>
                    
                    {/* Stats */}
                    <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
                      <div className="text-xs font-semibold text-muted-foreground">Efficiency</div>
                      <div className="text-xl font-bold text-primary">+85%</div>
                    </div>
                    <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
                      <div className="text-xs font-semibold text-muted-foreground">Response</div>
                      <div className="text-xl font-bold text-primary">&lt; 2min</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Time Card */}
          <Card className="relative overflow-hidden h-[400px] border-green-500/20 bg-gradient-to-b from-green-500/5 to-background">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-transparent to-emerald-500/5" />
            
            <div className="relative z-10 p-8 h-full flex flex-col">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2 text-foreground">Time</h3>
                <p className="text-muted-foreground">
                  Hours saved every day. Focus on selling, not admin work.
                </p>
              </div>
              
              <div className="flex-1 relative">
                {/* Visual Elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Clock face */}
                    <Clock className="w-24 h-24 text-green-500" />
                    
                    {/* Time saved indicators */}
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                      <div className="bg-green-500/20 text-green-600 px-3 py-1 rounded-full text-sm font-semibold">
                        +4 hrs/day
                      </div>
                    </div>
                    
                    {/* Productivity sparks */}
                    <Sparkles className="absolute -left-8 top-1/2 transform -translate-y-1/2 w-6 h-6 text-yellow-500" />
                    <Sparkles className="absolute -right-8 top-1/2 transform -translate-y-1/2 w-6 h-6 text-yellow-500" />
                    
                    {/* Progress bar */}
                    <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 w-32">
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>Automation</span>
                        <span>90%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full w-[90%] bg-gradient-to-r from-green-500 to-emerald-500 animate-pulse" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Freedom Card */}
          <Card className="relative overflow-hidden h-[400px] border-blue-500/20 bg-gradient-to-b from-blue-500/5 to-background">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-indigo-500/5" />
            
            <div className="relative z-10 p-8 h-full flex flex-col">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2 text-foreground">Freedom</h3>
                <p className="text-muted-foreground">
                  Work from anywhere. Your business runs itself.
                </p>
              </div>
              
              <div className="flex-1 relative">
                {/* Visual Elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Globe */}
                    <Globe className="w-20 h-20 text-blue-500" />
                    
                    {/* Location pins */}
                    <MapPin className="absolute -top-4 -left-4 w-6 h-6 text-red-500 animate-pulse" />
                    <MapPin className="absolute -top-4 -right-4 w-6 h-6 text-red-500 animate-pulse" style={{ animationDelay: '1s' }} />
                    <MapPin className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-6 h-6 text-red-500 animate-pulse" style={{ animationDelay: '2s' }} />
                    
                    {/* Connection indicators */}
                    <div className="absolute -left-12 top-1/2 transform -translate-y-1/2">
                      <Headphones className="w-6 h-6 text-purple-500" />
                    </div>
                    <div className="absolute -right-12 top-1/2 transform -translate-y-1/2">
                      <Users className="w-6 h-6 text-purple-500" />
                    </div>
                    
                    {/* Status */}
                    <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
                      <div className="bg-blue-500/20 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                        Always Connected
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection2;