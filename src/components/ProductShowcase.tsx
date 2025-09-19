import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const products = ['iPhone', 'Watch', 'Mac'];

const ProductShowcase: React.FC = () => {
  const [activeProduct, setActiveProduct] = useState('iPhone');

  return (
    <section id="product-showcase" className="bg-background px-6 py-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 max-w-4xl">
            The thousand cuts that are killing your business.
          </h2>
          <p className="text-lg md:text-xl text-foreground max-w-3xl leading-relaxed">
            It's not one big problem—it's the death by a thousand cuts. Every missed lead, every scattered system, 
            every hour spent on admin instead of selling. The chaos compounds until you're drowning in your own success.
          </p>
        </div>

        {/* Product Tabs */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex gap-2">
            {products.map((product) => (
              <button
                key={product}
                onClick={() => setActiveProduct(product)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeProduct === product
                    ? 'bg-foreground text-background'
                    : 'bg-secondary text-foreground hover:bg-muted'
                }`}
              >
                {product}
              </button>
            ))}
          </div>
          <a 
            href="#" 
            className="text-accent hover:underline text-sm font-medium flex items-center gap-1"
          >
            View all product innovations
            <span className="inline-block w-5 h-5 rounded-full border-2 border-accent flex items-center justify-center">
              <Plus className="w-3 h-3" />
            </span>
          </a>
        </div>

        {/* Product Cards - Horizontal Scroll */}
        <div className="flex gap-6 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide">
          {/* Lost Leads Card */}
          <div className="bg-black text-white rounded-3xl p-8 relative overflow-hidden group min-w-[400px] flex-shrink-0">
            <div className="relative z-10">
              <p className="text-gray-400 text-sm mb-4">Problem #1</p>
              <h3 className="text-3xl font-bold mb-8 leading-tight">
                Lost Leads
              </h3>
              
              <p className="text-gray-300 text-lg leading-relaxed">
                Leads slipping through cracks across multiple platforms. Every missed connection is money left on the table.
              </p>
              
              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-red-400">⚠</span>
                  <span className="text-gray-400">Facebook messages unread</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-red-400">⚠</span>
                  <span className="text-gray-400">Instagram DMs piling up</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-red-400">⚠</span>
                  <span className="text-gray-400">Email inquiries buried</span>
                </div>
              </div>
            </div>
            
            {/* iPhone Corner Image */}
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-gray-800 to-transparent opacity-50" />
            
            {/* Plus Button */}
            <button className="absolute bottom-6 right-6 w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
              <Plus className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Scattered Systems Card */}
          <div className="bg-highlight text-black rounded-3xl p-8 relative overflow-hidden min-w-[400px] flex-shrink-0">
            <div className="relative z-10">
              <p className="text-black/60 text-sm mb-4">Problem #2</p>
              <h3 className="text-3xl font-bold mb-8 leading-tight">
                Scattered Systems
              </h3>
              
              <p className="text-black/80 text-lg leading-relaxed mb-8">
                CRM, email, calendar, social—all disconnected. You're a juggler, not an agent.
              </p>
              
              {/* Systems Illustration */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="bg-black/10 rounded-lg p-4">
                  <div className="text-xs font-bold uppercase mb-2">CRM</div>
                  <div className="h-2 bg-black/20 rounded-full"></div>
                </div>
                <div className="bg-black/10 rounded-lg p-4">
                  <div className="text-xs font-bold uppercase mb-2">Email</div>
                  <div className="h-2 bg-black/20 rounded-full"></div>
                </div>
                <div className="bg-black/10 rounded-lg p-4">
                  <div className="text-xs font-bold uppercase mb-2">Calendar</div>
                  <div className="h-2 bg-black/20 rounded-full"></div>
                </div>
                <div className="bg-black/10 rounded-lg p-4">
                  <div className="text-xs font-bold uppercase mb-2">Social</div>
                  <div className="h-2 bg-black/20 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Time Drain Card */}
          <div className="bg-white rounded-3xl p-8 border border-border relative overflow-hidden min-w-[400px] flex-shrink-0">
            <div className="relative z-10">
              <p className="text-muted-foreground text-sm mb-4">Problem #3</p>
              <h3 className="text-3xl font-bold mb-4 leading-tight">
                Time Drain
              </h3>
              
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Hours spent on admin instead of selling. Your business runs you, not the other way around.
              </p>
              
              {/* Time Icon */}
              <div className="mt-12">
                <div className="w-32 h-32 rounded-full border-4 border-muted relative mx-auto">
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="w-1 h-12 bg-foreground origin-bottom transform rotate-45"></div>
                    <div className="w-1 h-8 bg-foreground origin-bottom transform -rotate-45"></div>
                  </div>
                </div>
                <p className="text-center mt-4 text-sm font-bold text-muted-foreground">
                  6+ hours daily on admin tasks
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