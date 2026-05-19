import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export function About() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-8 relative z-10 bg-[#1a2e1a]/95">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link to="/" className="text-white/60 hover:text-[#c8a84b] uppercase tracking-widest text-xs flex items-center gap-2 transition-colors w-max">
            <ChevronLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>
        <div className="text-center">
          <h1 className="font-serif text-4xl md:text-6xl text-[#c8a84b] mb-12">The Pran's Pickle Story</h1>
          
          <div className="prose prose-invert prose-lg mx-auto prose-p:text-jungle-cream/80 prose-p:leading-relaxed">
            <p className="mb-6 font-serif text-2xl text-jungle-cream italic text-center">
              "Made with wild jungle spices"
            </p>

          <p className="mb-8 font-sans">
             Our journey began deep in the heart of the jungle, where untamed flavours 
             grow wildly under the thick canopy. We realised that the most intense, soul-stirring
             spices were not farmed, but foraged.
          </p>
          
          <div className="my-16 aspect-video bg-black/30 border border-[#c8a84b]/20 relative overflow-hidden group">
            <div className="absolute inset-0 bg-[#1a2e1a]/40 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1596646549219-c0c885fa221a?q=80&w=2670&auto=format&fit=crop" 
              alt="Jungle Spices" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
          </div>

          <p className="mb-8 font-sans">
             At Pran's Pickle, we respect the ancestral ways. Every batch of our pickle is crafted
             by hand, preserving the fiery, earthy, and tangy essence of the wild. We don't 
             rush the process—our ingredients are sun-dried and macerated slowly, allowing Mother
             Nature to dictate the perfection of every jar.
          </p>
          
          <p className="mb-12 font-sans">
            Bring the raw, unbridled spirit of the jungle to your table. Explore flavors that 
            reawaken your ancestral roots and ignite your palate.
          </p>

        </div>
        </div>
      </div>
    </div>
  );
}
