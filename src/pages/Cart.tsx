import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, MessageCircle, ChevronLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    pin: ''
  });

  const deliveryFee = cartTotal > 499 ? 0 : 40;
  const grandTotal = cartTotal + (cartTotal > 0 ? deliveryFee : 0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCheckout = (paymentMethod: 'COD' | 'UPI') => {
    if (!formData.name || !formData.phone || !formData.address || !formData.pin) {
      alert("Please fill all delivery details");
      return;
    }

    const itemsList = cart.map(item => `${item.quantity}x ${item.product.name} (₹${item.product.price * item.quantity})`).join('\n   ');
    
    let message = '';
    
    if (paymentMethod === 'COD') {
      message = `🌿 PRAN'S PICKLE\n━━━━━━━━━━━━━━━\nNew Order!\n👤 Name: ${formData.name}\n📦 Items:\n   ${itemsList}\n💰 Total: ₹${grandTotal}\n🚚 Delivery: ₹${deliveryFee}\n💳 Payment: Cash on Delivery\n📍 Address: ${formData.address}\n📌 PIN: ${formData.pin}\n━━━━━━━━━━━━━━━\nPlease confirm! 🙏`;
    } else {
      message = `🌿 PRAN'S PICKLE\n━━━━━━━━━━━━━━━\nNew Order!\n👤 Name: ${formData.name}\n📦 Items:\n   ${itemsList}\n💰 Total: ₹${grandTotal}\n💳 Payment: Online/UPI\n📍 Address: ${formData.address}, PIN: ${formData.pin}\n━━━━━━━━━━━━━━━\nPayment done! Please confirm 🙏`;
    }

    const whatsappUrl = `https://wa.me/916003753207?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 flex flex-col items-center justify-center relative z-10 bg-[#1a2e1a]/95">
        <h2 className="font-serif text-3xl md:text-5xl text-[#c8a84b] mb-6">Your Cart is Empty</h2>
        <p className="text-jungle-cream/70 mb-10 font-sans tracking-widest uppercase">The jungle awaits your selection.</p>
        <Link to="/shop" className="px-8 py-3 bg-[#c8a84b] text-[#1a2e1a] font-bold tracking-widest uppercase text-sm hover:bg-[#e6d088] transition-colors">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-8 relative z-10 bg-[#1a2e1a]/95">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link to="/shop" className="text-white/60 hover:text-[#c8a84b] uppercase tracking-widest text-xs flex items-center gap-2 transition-colors w-max">
            <ChevronLeft className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl text-[#c8a84b] mb-12 text-center md:text-left">Your Harvest</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {cart.map((item) => (
              <div key={item.product.id} className="flex flex-col sm:flex-row gap-6 bg-[#2d4a2d]/30 border border-[#c8a84b]/20 p-4 rounded-sm backdrop-blur-sm">
                <div className="w-full sm:w-32 h-32 bg-black/20 flex-shrink-0">
                  <img src={item.product.image_url} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-serif text-xl text-jungle-cream mb-1">{item.product.name}</h3>
                      <p className="text-[#c8a84b] font-sans">₹{item.product.price}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-white/40 hover:text-red-400 transition-colors p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex justify-between items-center mt-4 sm:mt-0">
                    <div className="flex items-center border border-[#c8a84b]/40 bg-[#1a2e1a]/50">
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="px-3 py-1 text-jungle-cream hover:text-[#c8a84b] transition-colors"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-sm font-sans">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="px-3 py-1 text-jungle-cream hover:text-[#c8a84b] transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <p className="font-bold text-jungle-cream">₹{item.product.price * item.quantity}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout & Summary */}
          <div className="lg:col-span-5">
            <div className="bg-[#2d4a2d]/30 border border-[#c8a84b]/30 p-6 md:p-8 rounded-sm backdrop-blur-sm sticky top-28">
              <h2 className="font-serif text-2xl text-[#c8a84b] mb-6 border-b border-[#c8a84b]/20 pb-4">Order Summary</h2>
              
              <div className="flex justify-between mb-3 text-jungle-cream/80">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="flex justify-between mb-6 text-jungle-cream/80">
                <span>Delivery {cartTotal > 499 && <span className="text-green-400 text-xs ml-2">(Orders &gt; ₹499 free)</span>}</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between mb-8 text-xl font-bold text-jungle-cream border-t border-[#c8a84b]/20 pt-4">
                <span>Total</span>
                <span className="text-[#c8a84b]">₹{grandTotal}</span>
              </div>

              <div className="mt-8">
                <h3 className="font-serif text-xl text-[#c8a84b] mb-4">Delivery Details</h3>
                <div className="space-y-4 font-sans text-sm">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Full Name"
                    className="w-full bg-[#1a2e1a]/80 border border-[#c8a84b]/40 px-4 py-3 text-jungle-cream placeholder:text-white/30 focus:outline-none focus:border-[#c8a84b] transition-colors"
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone Number"
                    className="w-full bg-[#1a2e1a]/80 border border-[#c8a84b]/40 px-4 py-3 text-jungle-cream placeholder:text-white/30 focus:outline-none focus:border-[#c8a84b] transition-colors"
                  />
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Complete Delivery Address"
                    rows={3}
                    className="w-full bg-[#1a2e1a]/80 border border-[#c8a84b]/40 px-4 py-3 text-jungle-cream placeholder:text-white/30 focus:outline-none focus:border-[#c8a84b] transition-colors resize-none"
                  ></textarea>
                  <input
                    type="text"
                    name="pin"
                    value={formData.pin}
                    onChange={handleInputChange}
                    placeholder="PIN Code"
                    className="w-full bg-[#1a2e1a]/80 border border-[#c8a84b]/40 px-4 py-3 text-jungle-cream placeholder:text-white/30 focus:outline-none focus:border-[#c8a84b] transition-colors"
                  />
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <h3 className="font-serif text-xl text-[#c8a84b] mb-4">Payment Method</h3>
                <button 
                  onClick={() => handleCheckout('COD')}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-[#c8a84b] text-[#1a2e1a] font-bold tracking-widest uppercase text-sm hover:bg-[#e6d088] transition-colors"
                >
                  <MessageCircle className="w-5 h-5" /> Cash On Delivery (via WhatsApp)
                </button>
                <div className="text-center text-xs text-white/50 my-2 uppercase tracking-widest">- or -</div>
                <div className="border border-[#c8a84b]/30 p-4">
                  <p className="text-sm text-jungle-cream mb-3 text-center">Pay via UPI to: <strong>pran@upi</strong></p>
                  <button 
                    onClick={() => handleCheckout('UPI')}
                    className="w-full flex items-center justify-center gap-2 py-3 border border-[#c8a84b] text-[#c8a84b] font-bold tracking-widest uppercase text-sm hover:bg-[#c8a84b] hover:text-[#1a2e1a] transition-colors"
                  >
                     Confirm Paid Order
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
