import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function Navbar() {
  const { cartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 jungle-glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="font-serif text-2xl font-bold tracking-widest gold-gradient-text uppercase">
                Pran's Pickle
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-center space-x-8">
                <Link to="/" className="text-jungle-cream hover:text-jungle-gold transition-colors tracking-widest text-sm uppercase">Home</Link>
                <Link to="/shop" className="text-jungle-cream hover:text-jungle-gold transition-colors tracking-widest text-sm uppercase">Shop</Link>
                <Link to="/about" className="text-jungle-cream hover:text-jungle-gold transition-colors tracking-widest text-sm uppercase">About</Link>
                <Link to="/play" className="text-[#c8a84b] font-bold hover:text-white transition-colors tracking-widest text-sm uppercase">Play & Win</Link>
              </div>
            </div>

            {/* Cart & Mobile Toggle */}
            <div className="flex items-center space-x-6">
              <Link to="/cart" className="relative text-jungle-cream hover:text-jungle-gold transition-colors">
                <ShoppingCart className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-yellow-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
              
              <div className="md:hidden">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="text-jungle-cream hover:text-jungle-gold transition-colors p-2"
                >
                  {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-jungle-deep bg-opacity-95 backdrop-blur-md pt-24 px-6 md:hidden">
          <div className="flex flex-col space-y-8 text-center text-xl font-serif">
            <Link 
              to="/" 
              onClick={() => setIsMenuOpen(false)}
              className="text-jungle-cream hover:text-jungle-gold transition-colors uppercase tracking-widest"
            >
              Home
            </Link>
            <Link 
              to="/shop" 
              onClick={() => setIsMenuOpen(false)}
              className="text-jungle-cream hover:text-jungle-gold transition-colors uppercase tracking-widest"
            >
              Shop
            </Link>
            <Link 
              to="/about" 
              onClick={() => setIsMenuOpen(false)}
              className="text-jungle-cream hover:text-jungle-gold transition-colors uppercase tracking-widest"
            >
              About
            </Link>
            <Link 
              to="/play" 
              onClick={() => setIsMenuOpen(false)}
              className="text-[#c8a84b] font-bold hover:text-white transition-colors uppercase tracking-widest"
            >
              Play & Win
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
