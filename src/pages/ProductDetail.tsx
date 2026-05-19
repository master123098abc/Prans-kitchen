import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { product, loading } = useProduct(id || '');
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#1a2e1a] z-10 relative">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#c8a84b]"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-[#1a2e1a] z-10 relative">
        <h2 className="font-serif text-3xl text-[#c8a84b] mb-4">Product Not Found</h2>
        <Link to="/shop" className="border-b border-jungle-cream text-jungle-cream uppercase tracking-widest text-sm pb-1">
          Return to Shop
        </Link>
      </div>
    );
  }

  const images = [
    product.image_url,
    product.image_url2,
    product.image_url3,
    product.image_url4,
    product.image_url5
  ].filter(Boolean) as string[];

  const handleWhatsAppOrder = () => {
    const message = `Hi Pran's Pickle!\nI would like to order:\n\n*${product.name}*\nQuantity: ${quantity}\nPrice: ₹${product.price * quantity}\n\nPlease help me complete this order.`;
    const whatsappUrl = `https://wa.me/916003753207?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 md:px-8 relative z-10 bg-[#1a2e1a]/95">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link to="/shop" className="text-white/60 hover:text-[#c8a84b] uppercase tracking-widest text-xs flex items-center gap-2 transition-colors">
            <ChevronLeft className="w-4 h-4" /> Back to Harvest
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20">
          {/* Image Gallery */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-squarebg-black/20 border border-[#c8a84b]/20 group overflow-hidden">
              <img 
                src={images[currentImageIndex]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
              {images.length > 1 && (
                <>
                  <button 
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#c8a84b]/80"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#c8a84b]/80"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {images.map((_, idx) => (
                      <div 
                        key={idx} 
                        className={`w-2 h-2 rounded-full transition-all ${idx === currentImageIndex ? 'bg-[#c8a84b] w-4' : 'bg-white/50'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
            
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
                {images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-20 h-20 flex-shrink-0 border-2 transition-all ${idx === currentImageIndex ? 'border-[#c8a84b]' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            {product.badge && (
              <span className="inline-block px-3 py-1 bg-[#c8a84b] text-[#1a2e1a] text-xs font-bold uppercase tracking-wider w-max mb-4">
                {product.badge}
              </span>
            )}
            
            <h1 className="font-serif text-4xl lg:text-5xl text-[#c8a84b] mb-4 leading-tight">
              {product.name}
            </h1>
            
            <p className="font-sans text-2xl text-jungle-cream mb-6">
              ₹{product.price}
            </p>
            
            <div className="w-12 h-px bg-[#c8a84b]/50 mb-6"></div>
            
            <div className="prose prose-invert prose-p:text-jungle-cream/80 mb-10">
              <p className="font-sans leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="flex flex-col gap-6 mt-auto">
              <div className="flex items-center gap-4">
                <span className="text-sm tracking-widest uppercase text-white/70">Quantity</span>
                <div className="flex items-center border border-[#c8a84b]/40">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-jungle-cream hover:text-[#c8a84b] transition-colors"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-sans">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-jungle-cream hover:text-[#c8a84b] transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 flex items-center justify-center gap-2 py-4 bg-[#c8a84b] text-[#1a2e1a] font-bold tracking-widest uppercase text-sm hover:bg-[#e6d088] transition-colors"
                >
                  <ShoppingCart className="w-5 h-5" /> Add to Cart
                </button>
                <button 
                  onClick={handleWhatsAppOrder}
                  className="flex-1 flex items-center justify-center gap-2 py-4 border-2 border-[#25D366] text-[#25D366] font-bold tracking-widest uppercase text-sm hover:bg-[#25D366] hover:text-[#1a2e1a] transition-colors"
                >
                  <MessageCircle className="w-5 h-5" /> Order via WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
