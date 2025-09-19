import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const products = ['iPhone', 'Watch', 'Mac'];

const ProductShowcase: React.FC = () => {
  const [activeProduct, setActiveProduct] = useState('iPhone');

  return (
    <section className="bg-background px-6 py-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 max-w-4xl">
            The proof is in our products.
          </h2>
          <p className="text-lg md:text-xl text-foreground max-w-3xl leading-relaxed">
            We design products with the environment in mind. That includes making them durable and energy efficient, and using smarter chemistry to ensure that they're safe for everyone who assembles, uses, and recycles them.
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
          {/* Recycled Content Card */}
          <div className="bg-black text-white rounded-3xl p-8 relative overflow-hidden group min-w-[400px] flex-shrink-0">
            <div className="relative z-10">
              <p className="text-gray-400 text-sm mb-4">iPhone Air</p>
              <h3 className="text-3xl font-bold mb-8 leading-tight">
                More recycled content.<br />
                From the outside in.
              </h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <span className="text-highlight text-2xl">♻</span>
                  <span className="text-3xl font-bold tracking-wide">TITANIUM</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-highlight text-2xl">♻</span>
                  <span className="text-3xl font-bold tracking-wide">COBALT</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-highlight text-2xl">♻</span>
                  <span className="text-3xl font-bold tracking-wide">GOLD</span>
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

          {/* Packaging Card */}
          <div className="bg-highlight text-black rounded-3xl p-8 relative overflow-hidden min-w-[400px] flex-shrink-0">
            <div className="relative z-10">
              <p className="text-black/60 text-sm mb-4">Package and Ship</p>
              <h3 className="text-3xl font-bold mb-8 leading-tight">
                Good things<br />
                come in small, 100%<br />
                fiber-based packages.
              </h3>
              
              {/* Package Illustration */}
              <div className="my-12">
                <svg className="w-32 h-32 mx-auto" viewBox="0 0 128 128" fill="none">
                  <path d="M32 48L64 32L96 48V80L64 96L32 80V48Z" stroke="currentColor" strokeWidth="2"/>
                  <path d="M64 32V96" stroke="currentColor" strokeWidth="2"/>
                  <path d="M32 48L96 80" stroke="currentColor" strokeWidth="2" opacity="0.3"/>
                  <path d="M96 48L32 80" stroke="currentColor" strokeWidth="2" opacity="0.3"/>
                </svg>
              </div>
              
              {/* Arrow indicator */}
              <div className="absolute bottom-24 left-8">
                <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none">
                  <path d="M32 12C32 12 32 42 32 42" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M22 32L32 42L42 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 52C12 52 52 52 52 52" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </div>
              
              <p className="text-xs font-bold uppercase mt-8 leading-relaxed">
                iPhone 17 is shipped in<br />
                compact packaging,<br />
                allowing 35% more<br />
                products per trip<br />
                which reduces<br />
                transport emissions.³
              </p>
            </div>
          </div>

          {/* Recovery Card */}
          <div className="bg-white rounded-3xl p-8 border border-border relative overflow-hidden min-w-[400px] flex-shrink-0">
            <div className="relative z-10">
              <p className="text-muted-foreground text-sm mb-4">Recovery</p>
              <h3 className="text-3xl font-bold mb-4 leading-tight">
                Daisy gets the most<br />
                out of your device.
              </h3>
              
              <p className="text-sm text-muted-foreground mb-6">
                Our disassembly robot<br />
                Daisy can take apart<br />
                200 iPhones per hour<br />
                for material recovery.
              </p>
              
              {/* Daisy Icon */}
              <div className="absolute bottom-8 right-8">
                <div className="w-24 h-24 rounded-full bg-highlight/20 flex items-center justify-center">
                  <svg className="w-12 h-12 text-highlight" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2"/>
                    <path d="M24 14V34M14 24H34" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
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