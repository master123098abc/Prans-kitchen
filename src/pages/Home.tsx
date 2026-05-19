import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ShoppingBag, Gamepad2 } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';

export function Home() {
  const { products, loading } = useProducts();
  const featuredProducts = products.slice(0, 4); // Show up to 4 featured products

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center px-4">
        <div className="z-10 flex flex-col items-center max-w-3xl">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 gold-gradient-text tracking-wider uppercase drop-shadow-lg">
            Pran's Pickle
          </h1>
          <p className="font-sans text-lg md:text-2xl text-jungle-cream mb-10 tracking-widest uppercase opacity-90 drop-shadow-md">
            Wild Flavours From The Heart of The Jungle
          </p>
          <Link 
            to="/shop" 
            className="group relative inline-flex items-center justify-center px-8 py-4 font-serif text-lg tracking-widest text-[#c8a84b] border-2 border-[#c8a84b] uppercase overflow-hidden transition-all hover:bg-[#c8a84b] hover:text-[#1a2e1a] backdrop-blur-sm bg-black/20"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore Our Flavours <ShoppingBag className="w-5 h-5" />
            </span>
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-10">
          <ChevronDown className="w-10 h-10 text-jungle-cream opacity-70" />
        </div>
      </section>

      {/* Story Section */}
      <section className="relative z-10 py-32 px-6 bg-gradient-to-b from-transparent to-[#1a2e1a]/90">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-5xl text-[#c8a84b] mb-8 leading-tight">
            Deep in the jungle,<br />we found the finest spices.
          </h2>
          <p className="font-sans text-lg md:text-xl text-jungle-cream/80 leading-relaxed max-w-2xl mx-auto">
            Our pickles are a testament to the untamed beauty of wild ingredients. 
            Handpicked, sun-dried, and aged with ancestral wisdom. Every jar holds a 
            story of the forest.
          </p>
        </div>
      </section>

      {/* Game Section CTA */}
      <section className="relative z-10 py-16 px-4 bg-[#1a2e1a] border-y border-[#c8a84b]/20 text-center overflow-hidden">
        {/* Decorative background for the CTA */}
        <div className="absolute inset-0 bg-[#c8a84b]/5 transform -skew-y-3 scale-110 pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
           <Gamepad2 className="w-16 h-16 text-[#c8a84b] mx-auto mb-6" />
           <h2 className="font-serif text-3xl md:text-5xl text-[#c8a84b] mb-4">Play & Win 10% Off!</h2>
           <p className="text-jungle-cream/80 text-lg mb-8 max-w-2xl mx-auto">
             Think you have quick reflexes? Play the Jungle Harvest Challenge and catch the finest ingredients to unlock an exclusive discount code.
           </p>
           <Link to="/play" className="inline-flex items-center gap-2 px-8 py-3 bg-[#c8a84b] text-[#1a2e1a] font-bold tracking-widest uppercase hover:bg-white transition-all text-lg rounded-sm shadow-xl hover:shadow-[#c8a84b]/20 hover:-translate-y-1">
             <Gamepad2 className="w-5 h-5" /> Start Playing
           </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="relative z-10 py-20 px-4 md:px-8 bg-[#1a2e1a]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-5xl text-[#c8a84b] inline-block relative border-b-2 border-[#c8a84b]/30 pb-4">
              Jungle Foraged
            </h2>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#c8a84b]"></div>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
              {featuredProducts.map((product) => (
                <Link key={product.id} to={`/product/${product.id}`} className="group relative block bg-[#2d4a2d]/40 backdrop-blur-sm border border-[#c8a84b]/20 hover:border-[#c8a84b]/60 transition-all overflow-hidden rounded-sm">
                  {product.badge && (
                    <div className="absolute top-4 right-4 z-20 bg-[#c8a84b] text-[#1a2e1a] text-xs font-bold px-3 py-1 uppercase tracking-wider">
                      {product.badge}
                    </div>
                  )}
                  <div className="aspect-[4/5] overflow-hidden relative bg-black/20">
                    {/* Fog effect on card hover */}
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />
                    <img 
                      src={product.image_url} 
                      alt={product.name}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700" 
                    />
                  </div>
                  <div className="p-4 md:p-6 flex flex-col items-center text-center">
                    <h3 className="font-serif text-lg md:text-xl text-jungle-cream mb-2 group-hover:text-[#c8a84b] transition-colors">
                      {product.name}
                    </h3>
                    <p className="font-sans text-[#c8a84b] font-medium mb-4">
                      ₹{product.price}
                    </p>
                    <button className="w-full py-2 border border-[#c8a84b]/50 text-sm tracking-widest uppercase text-jungle-cream group-hover:bg-[#c8a84b] group-hover:text-[#1a2e1a] transition-all">
                      Add to Cart
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          )}
          
          <div className="mt-16 text-center">
            <Link to="/shop" className="inline-block border-b border-[#c8a84b] pb-1 text-[#c8a84b] font-sans tracking-widest uppercase hover:text-white hover:border-white transition-all text-sm">
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
