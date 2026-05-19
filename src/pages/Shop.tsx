import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';

export function Shop() {
  const { products, loading } = useProducts();
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Mango', 'Mixed', 'Lemon', 'Garlic', 'Special'];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category?.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-8 relative z-10 bg-[#1a2e1a]/95">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <Link to="/" className="text-white/60 hover:text-[#c8a84b] uppercase tracking-widest text-xs flex items-center gap-2 transition-colors w-max">
            <ChevronLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-6xl text-[#c8a84b] mb-4">Our Harvest</h1>
          <p className="font-sans text-jungle-cream/70 tracking-widest uppercase text-sm">Select Your Wild Flavour</p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 border text-sm tracking-widest uppercase transition-all ${
                activeCategory === cat 
                  ? 'border-[#c8a84b] bg-[#c8a84b]/10 text-[#c8a84b]' 
                  : 'border-white/20 text-white/60 hover:border-[#c8a84b]/50 hover:text-[#c8a84b]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#c8a84b]"></div>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group relative flex flex-col bg-[#2d4a2d]/30 backdrop-blur-md border border-[#c8a84b]/10 hover:border-[#c8a84b]/40 transition-all rounded-sm">
                {product.badge && (
                  <div className="absolute top-4 right-4 z-20 bg-[#c8a84b] text-[#1a2e1a] text-xs font-bold px-3 py-1 uppercase tracking-wider">
                    {product.badge}
                  </div>
                )}
                
                <Link to={`/product/${product.id}`} className="block aspect-[4/5] overflow-hidden relative bg-black/20">
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />
                  <img 
                    src={product.image_url} 
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" 
                  />
                </Link>
                
                <div className="p-4 flex flex-col flex-grow items-center text-center">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-serif text-lg text-jungle-cream mb-1 hover:text-[#c8a84b] transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="font-sans text-[#c8a84b] font-medium mt-auto mb-4">
                    ₹{product.price}
                  </p>
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      addToCart(product);
                    }}
                    className="w-full py-2.5 border border-[#c8a84b] text-xs tracking-widest uppercase text-[#c8a84b] hover:bg-[#c8a84b] hover:text-[#1a2e1a] transition-all"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-white/60 font-sans tracking-widest uppercase">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
