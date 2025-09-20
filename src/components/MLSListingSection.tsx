import React from 'react';
import { ChevronRight, FileText, Sparkles, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/card';

const MLSListingSection: React.FC = () => {
  return (
    <section className="bg-background px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Visual Content - Document Mockup */}
          <div className="flex-1 flex justify-center lg:justify-start">
            <div className="relative">
              {/* Main Document Card */}
              <Card className="w-80 h-96 bg-card border-2 border-border shadow-2xl p-6 relative overflow-hidden">
                <div className="absolute top-3 right-3">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <FileText className="w-5 h-5 text-primary" />
                    <span className="text-sm font-semibold text-foreground">MLS Listing Draft</span>
                  </div>
                  
                  {/* Simulated listing content */}
                  <div className="space-y-3">
                    <div className="h-2 bg-primary/20 rounded-full w-3/4"></div>
                    <div className="h-2 bg-primary/15 rounded-full w-full"></div>
                    <div className="h-2 bg-primary/15 rounded-full w-5/6"></div>
                    
                    <div className="pt-2">
                      <div className="h-8 bg-gradient-to-r from-primary/30 to-primary/10 rounded-lg mb-3"></div>
                      <div className="space-y-2">
                        <div className="h-2 bg-muted rounded-full w-full"></div>
                        <div className="h-2 bg-muted rounded-full w-4/5"></div>
                        <div className="h-2 bg-muted rounded-full w-full"></div>
                        <div className="h-2 bg-muted rounded-full w-3/4"></div>
                      </div>
                    </div>
                    
                    <div className="pt-2">
                      <div className="h-6 bg-primary/20 rounded-lg w-2/3 mb-2"></div>
                      <div className="space-y-2">
                        <div className="h-2 bg-muted rounded-full w-full"></div>
                        <div className="h-2 bg-muted rounded-full w-5/6"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Badge overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-primary/10 backdrop-blur-sm rounded-lg p-3 border border-primary/20">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-primary">Creative Copy That Sells</span>
                      <TrendingUp className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                </div>
              </Card>
              
              {/* Floating accent cards */}
              <Card className="absolute -top-4 -right-4 w-24 h-32 bg-card/80 backdrop-blur-sm border border-border/50 p-3 rotate-6">
                <div className="space-y-2">
                  <div className="h-1.5 bg-primary/30 rounded-full w-full"></div>
                  <div className="h-1.5 bg-primary/20 rounded-full w-3/4"></div>
                  <div className="h-1.5 bg-primary/20 rounded-full w-5/6"></div>
                </div>
              </Card>
              
              <Card className="absolute -bottom-4 -left-4 w-28 h-36 bg-card/80 backdrop-blur-sm border border-border/50 p-3 -rotate-6">
                <div className="space-y-2">
                  <div className="h-1.5 bg-primary/30 rounded-full w-full"></div>
                  <div className="h-1.5 bg-primary/20 rounded-full w-4/5"></div>
                  <div className="h-1.5 bg-primary/20 rounded-full w-full"></div>
                  <div className="h-1.5 bg-primary/15 rounded-full w-2/3"></div>
                </div>
              </Card>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 max-w-xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Your listings
              <br />
              deserve better copy
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We'll craft compelling property descriptions that sell. Get your free custom MLS listing draft with creative copy that captures buyers' attention and showcases your property's unique value.
            </p>
            <button className="flex items-center gap-2 text-primary hover:underline transition-all text-lg font-medium group">
              <span>Get Your Free Draft</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MLSListingSection;