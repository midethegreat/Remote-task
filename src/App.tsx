/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  Menu, 
  Search, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight,
  Home,
  ShieldCheck,
  Tag,
  Phone,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, CATEGORIES, REVIEWS, Product, Category } from './constants';

type Page = 'landing' | 'shop' | 'product' | 'cart' | 'checkout';

interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const addToCart = (product: Product, size: string = 'Medium') => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.selectedSize === size) 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size }];
    });
    setCurrentPage('cart');
  };

  const removeFromCart = (id: string, size: string) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.selectedSize === size)));
  };

  const updateQuantity = (id: string, size: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id && item.selectedSize === size) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.priceMin * item.quantity), 0);

  const Header = () => (
    <header className="sticky top-0 z-50 bg-bg-main/80 backdrop-blur-md px-4 md:px-8 py-4 flex items-center justify-between border-b border-zinc-200">
      <div 
        className="text-2xl md:text-3xl font-bold tracking-tight cursor-pointer" 
        onClick={() => setCurrentPage('landing')}
      >
        Phebymol
      </div>
      
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-8 font-medium">
        <button onClick={() => setCurrentPage('landing')} className={`hover:text-primary transition-colors ${currentPage === 'landing' ? 'text-primary' : ''}`}>Home</button>
        <button onClick={() => setCurrentPage('shop')} className={`hover:text-primary transition-colors ${currentPage === 'shop' ? 'text-primary' : ''}`}>Shop</button>
        <button className="hover:text-primary transition-colors">About Us</button>
        <button className="hover:text-primary transition-colors">Contact</button>
      </nav>

      <div className="flex items-center gap-4">
        <button onClick={() => setCurrentPage('cart')} className="relative p-2 hover:bg-zinc-200 rounded-full transition-colors">
          <ShoppingCart className="w-6 h-6" />
          {cart.length > 0 && (
            <span className="absolute top-0 right-0 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {cart.length}
            </span>
          )}
        </button>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 md:hidden">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </header>
  );

  const Footer = () => (
    <footer className="bg-primary text-white p-8 md:p-16 mt-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Phebymol</h2>
          <p className="text-sm opacity-70 leading-relaxed">
            Handcrafted bedding and home essentials designed for extraordinary rest and luxurious comfort.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-6">Contact Us</h3>
          <div className="space-y-4 text-sm opacity-80">
            <p className="flex items-center gap-3"><Phone className="w-4 h-4" /> +234 123 456 7890</p>
            <p className="flex items-center gap-3"><MapPin className="w-4 h-4" /> Lagos, Nigeria</p>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-6">Quick Links</h3>
          <ul className="space-y-3 text-sm opacity-80">
            <li className="hover:translate-x-1 transition-transform cursor-pointer">About Us</li>
            <li className="hover:translate-x-1 transition-transform cursor-pointer">Reseller</li>
            <li className="hover:translate-x-1 transition-transform cursor-pointer">Refund and Return Policy</li>
            <li className="hover:translate-x-1 transition-transform cursor-pointer">FAQ</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-6">Shop</h3>
          <ul className="space-y-3 text-sm opacity-80">
            <li className="hover:translate-x-1 transition-transform cursor-pointer">Mattress & Protectores</li>
            <li className="hover:translate-x-1 transition-transform cursor-pointer">Bed Frames</li>
            <li className="hover:translate-x-1 transition-transform cursor-pointer">Bath</li>
            <li className="hover:translate-x-1 transition-transform cursor-pointer">Pillows</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 text-center text-sm opacity-50">
        © 2024 Phebymol. All rights reserved.
      </div>
    </footer>
  );

  const LandingPage = () => (
    <div className="space-y-24">
      {/* Hero */}
      <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <img 
          src="https://picsum.photos/seed/hero-bed/1920/1080" 
          alt="Hero" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-6 md:px-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-7xl font-serif text-white leading-tight mb-6">
              Step into a world of <span className="text-primary italic font-bold">luxurious</span> comfort.
            </h1>
            <p className="text-white/90 mb-10 text-lg md:text-xl leading-relaxed">
              Discover textures that soothe, fabrics that breathe, and designs that inspire. Because your dreams deserve the very best.
            </p>
            <button 
              onClick={() => setCurrentPage('shop')}
              className="bg-primary text-white px-8 py-4 rounded-full text-lg font-bold flex items-center gap-3 hover:scale-105 transition-all shadow-xl"
            >
              Shop Now <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-24">
        {/* Categories */}
        <section>
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Shop By Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {CATEGORIES.map(cat => (
              <div 
                key={cat.id} 
                className="flex flex-col items-center cursor-pointer group"
                onClick={() => setCurrentPage('shop')}
              >
                <div className="w-full aspect-square rounded-3xl overflow-hidden mb-4 shadow-lg">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="font-bold text-xl group-hover:text-primary transition-colors">{cat.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Our Craft */}
        <section className="space-y-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center">Our Craft</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Home, text: 'Simple, beautiful design', desc: 'Minimalist aesthetics that complement any bedroom decor.' },
              { icon: ShieldCheck, text: 'Quality materials', desc: 'Only the finest fabrics sourced for durability and softness.' },
              { icon: Tag, text: 'Fair pricing', desc: 'Luxury comfort made accessible through direct-to-consumer value.' }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl flex flex-col items-center text-center gap-4 shadow-sm border border-zinc-100 hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-2">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl">{item.text}</h3>
                <p className="text-sm opacity-60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Us */}
        <section className="py-20 px-8 bg-zinc-200/50 rounded-[3rem]">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Why Phebymol?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Excellent Customer Service', desc: 'Our trained team elevates your shopping. From inquiries to purchases, expect exceptional support for an enhanced experience.' },
              { title: 'Quality Products', desc: 'We source only the best materials, from manufacturers who put quality first.' },
              { title: 'Rewards for loyalty', desc: 'Choose loyalty, and reap rewards. Invest for returns, and enjoy privileges. Trust us, be appreciated. Your lasting partnership matters' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-6">
                <div className="w-20 h-20 shrink-0 bg-white rounded-full flex items-center justify-center shadow-md">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-2xl">
                    {i + 1}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-3">{item.title}</h3>
                  <p className="text-sm opacity-70 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Customer Reviews</h2>
          <div className="max-w-3xl mx-auto bg-white p-12 rounded-[2rem] shadow-xl relative">
            <div className="flex items-center justify-center gap-1 mb-6">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className={`w-6 h-6 ${i <= REVIEWS[0].rating ? 'fill-primary text-primary' : 'text-zinc-200'}`} />)}
            </div>
            <p className="text-xl md:text-2xl italic text-center leading-relaxed mb-8 text-zinc-700">
              "{REVIEWS[0].text}"
            </p>
            <h3 className="font-bold text-xl text-center">— {REVIEWS[0].author}</h3>
            
            <div className="absolute top-1/2 -translate-y-1/2 -left-6 md:-left-12">
              <button className="p-4 rounded-full bg-white shadow-lg hover:bg-zinc-50 transition-colors"><ChevronLeft className="w-6 h-6" /></button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-6 md:-right-12">
              <button className="p-4 rounded-full bg-white shadow-lg hover:bg-zinc-50 transition-colors"><ChevronRight className="w-6 h-6" /></button>
            </div>
          </div>
        </section>

        <div className="pb-12 flex justify-center">
          <button 
            onClick={() => setCurrentPage('shop')}
            className="w-full md:w-auto md:px-24 bg-primary text-white py-5 rounded-2xl font-bold text-xl shadow-2xl hover:scale-105 transition-transform"
          >
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );

  const ShopPage = () => (
    <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <h1 className="text-4xl font-bold">Our Collection</h1>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full bg-white border border-zinc-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).map(product => (
          <motion.div 
            layoutId={product.id}
            key={product.id} 
            className="bg-white border border-zinc-100 rounded-[2rem] p-4 flex flex-col hover:shadow-xl transition-all group"
          >
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-4">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {product.discount && (
                <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  -{product.discount}%
                </div>
              )}
            </div>
            <div className="px-2 flex-1 flex flex-col">
              <h3 className="font-bold text-xl mb-2">{product.name}</h3>
              <p className="text-primary font-bold text-lg mb-6">
                ₦ {product.priceMin.toLocaleString()} - ₦ {product.priceMax.toLocaleString()}
              </p>
              <button 
                onClick={() => {
                  setSelectedProduct(product);
                  setCurrentPage('product');
                }}
                className="mt-auto w-full bg-zinc-100 text-zinc-900 py-3 rounded-xl text-sm font-bold hover:bg-primary hover:text-white transition-colors"
              >
                View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const ProductDetailPage = () => {
    const [activeTab, setActiveTab] = useState<'size' | 'care' | 'desc'>('size');
    const product = selectedProduct || PRODUCTS[0];

    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Images */}
          <div className="space-y-6">
            <div className="aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl border border-zinc-200">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden border-2 border-transparent hover:border-primary cursor-pointer transition-all">
                  <img src={product.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-10">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
              <div className="flex items-center gap-4">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-primary text-primary" />)}
                </div>
                <span className="text-sm opacity-50">(48 Reviews)</span>
              </div>
            </div>

            <p className="text-3xl md:text-4xl font-bold text-primary">
              ₦ {product.priceMin.toLocaleString()} - ₦ {product.priceMax.toLocaleString()}
            </p>

            <div className="space-y-6">
              <div className="space-y-3">
                <label className="block font-bold text-lg">Select Size</label>
                <div className="flex gap-3">
                  {['Small', 'Medium', 'Large'].map(size => (
                    <button key={size} className="px-6 py-3 rounded-xl border border-zinc-200 hover:border-primary hover:text-primary font-bold transition-all">
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  onClick={() => addToCart(product)}
                  className="flex-[2] bg-primary text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform shadow-xl"
                >
                  <ShoppingCart className="w-6 h-6" /> Add to cart
                </button>
                <button className="flex-1 bg-zinc-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-zinc-800 transition-colors">
                  Buy Now
                </button>
              </div>
            </div>

            <div className="space-y-8 pt-8">
              <div className="flex gap-10 border-b border-zinc-200">
                {['Size Chart', 'Material Care', 'Description'].map((tab, i) => {
                  const key = ['size', 'care', 'desc'][i] as any;
                  return (
                    <button 
                      key={key}
                      onClick={() => setActiveTab(key)}
                      className={`pb-4 text-lg font-bold transition-all relative ${activeTab === key ? 'text-primary' : 'opacity-40 hover:opacity-100'}`}
                    >
                      {tab}
                      {activeTab === key && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full" />}
                    </button>
                  );
                })}
              </div>

              <div className="min-h-[150px] text-zinc-600 leading-relaxed">
                {activeTab === 'size' && (
                  <div className="space-y-6">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="text-zinc-400 text-sm uppercase tracking-wider">
                          <th className="pb-4 font-medium">Size Name</th>
                          <th className="pb-4 font-medium">Flat Sheet (FT)</th>
                          <th className="pb-4 font-medium">Flat Sheet (CM)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-100">
                        <tr className="hover:bg-zinc-50 transition-colors"><td className="py-4 font-bold text-zinc-900">Small</td><td className="py-4">2FT x 4FT</td><td className="py-4">2cm x 3cm</td></tr>
                        <tr className="hover:bg-zinc-50 transition-colors"><td className="py-4 font-bold text-zinc-900">Medium</td><td className="py-4">3FT x 6FT</td><td className="py-4">2cm x 3cm</td></tr>
                        <tr className="hover:bg-zinc-50 transition-colors"><td className="py-4 font-bold text-zinc-900">Large</td><td className="py-4">4FT x 8FT</td><td className="py-4">2cm x 3cm</td></tr>
                      </tbody>
                    </table>
                  </div>
                )}
                {activeTab === 'care' && <p className="text-lg">{product.materialCare}</p>}
                {activeTab === 'desc' && <p className="text-lg">{product.description}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        <div className="mt-32 space-y-12">
          <h2 className="text-3xl font-bold text-center">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {PRODUCTS.slice(0, 4).map(p => (
              <div key={p.id} className="bg-white border border-zinc-100 rounded-3xl p-4 hover:shadow-lg transition-all group cursor-pointer">
                <div className="aspect-square rounded-2xl overflow-hidden mb-4">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <h4 className="font-bold text-lg mb-1">{p.name}</h4>
                <p className="text-primary font-bold">₦ {p.priceMin.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const CartPage = () => (
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <h1 className="text-4xl font-bold mb-12">Your Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-zinc-300">
              <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p className="text-xl opacity-50 mb-8">Your cart is empty</p>
              <button onClick={() => setCurrentPage('shop')} className="bg-primary text-white px-8 py-3 rounded-xl font-bold">Start Shopping</button>
            </div>
          ) : (
            cart.map(item => (
              <div key={`${item.id}-${item.selectedSize}`} className="bg-white border border-zinc-100 rounded-[2rem] p-6 flex gap-8 items-center shadow-sm">
                <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0 shadow-md">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-bold">{item.name}</h3>
                    <button 
                      onClick={() => removeFromCart(item.id, item.selectedSize)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-sm text-zinc-400 font-medium uppercase tracking-wider">Size: {item.selectedSize}</p>
                  <div className="flex items-center justify-between pt-4">
                    <p className="text-2xl font-bold text-primary">₦ {item.priceMin.toLocaleString()}</p>
                    <div className="flex items-center gap-4 bg-zinc-100 rounded-xl px-4 py-2">
                      <button onClick={() => updateQuantity(item.id, item.selectedSize, -1)} className="hover:text-primary transition-colors"><Minus className="w-5 h-5" /></button>
                      <span className="font-bold text-lg w-8 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.selectedSize, 1)} className="hover:text-primary transition-colors"><Plus className="w-5 h-5" /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        <div className="space-y-8">
          <div className="bg-white border border-zinc-100 rounded-[2.5rem] p-8 shadow-xl space-y-8">
            <h2 className="text-2xl font-bold">Order Summary</h2>
            
            <div className="space-y-4">
              <div className="flex gap-2">
                <input type="text" placeholder="Coupon Code" className="flex-1 bg-zinc-100 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20" />
                <button className="bg-zinc-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-zinc-800 transition-colors">Apply</button>
              </div>
            </div>

            <div className="space-y-4 text-lg">
              <div className="flex justify-between text-zinc-500">
                <span>Subtotal</span>
                <span className="font-bold text-zinc-900">₦ {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-zinc-500">
                <span>Shipping</span>
                <span className="text-emerald-600 font-bold">Calculated at next step</span>
              </div>
              <div className="h-px bg-zinc-100 my-6" />
              <div className="flex justify-between text-2xl font-bold">
                <span>Total</span>
                <span className="text-primary">₦ {subtotal.toLocaleString()}</span>
              </div>
            </div>

            <button 
              onClick={() => setCurrentPage('checkout')}
              disabled={cart.length === 0}
              className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-xl shadow-xl hover:scale-[1.02] transition-transform disabled:opacity-50"
            >
              Checkout Now
            </button>
          </div>
          
          <div className="flex items-center justify-center gap-4 text-zinc-400 text-sm">
            <ShieldCheck className="w-5 h-5" />
            <span>Secure Checkout Guaranteed</span>
          </div>
        </div>
      </div>
    </div>
  );

  const CheckoutPage = () => (
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Form */}
        <div className="space-y-12">
          <h2 className="text-4xl font-bold">Shipping Details</h2>
          
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold opacity-50">First Name</label>
                <input type="text" className="w-full bg-white border border-zinc-200 rounded-xl p-4 focus:ring-2 focus:ring-primary/20" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold opacity-50">Last Name</label>
                <input type="text" className="w-full bg-white border border-zinc-200 rounded-xl p-4 focus:ring-2 focus:ring-primary/20" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold opacity-50">Email Address</label>
              <input type="email" className="w-full bg-white border border-zinc-200 rounded-xl p-4 focus:ring-2 focus:ring-primary/20" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold opacity-50">Phone Number</label>
              <input type="text" className="w-full bg-white border border-zinc-200 rounded-xl p-4 focus:ring-2 focus:ring-primary/20" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold opacity-50">Delivery Address</label>
              <input type="text" className="w-full bg-white border border-zinc-200 rounded-xl p-4 focus:ring-2 focus:ring-primary/20" />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold opacity-50">City</label>
                <input type="text" className="w-full bg-white border border-zinc-200 rounded-xl p-4 focus:ring-2 focus:ring-primary/20" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold opacity-50">State</label>
                <select className="w-full bg-white border border-zinc-200 rounded-xl p-4 focus:ring-2 focus:ring-primary/20">
                  <option>Select State</option>
                  <option>Lagos</option>
                  <option>Abuja</option>
                  <option>Ogun</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Payment Method</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex items-center justify-between p-6 bg-white border-2 border-primary rounded-2xl cursor-pointer">
                <div className="flex items-center gap-4">
                  <input type="radio" name="payment" defaultChecked className="w-5 h-5 text-primary" />
                  <span className="font-bold">Paystack</span>
                </div>
                <div className="flex gap-2">
                  <div className="w-8 h-5 bg-zinc-100 rounded" />
                  <div className="w-8 h-5 bg-zinc-100 rounded" />
                </div>
              </label>
              <label className="flex items-center justify-between p-6 bg-white border-2 border-zinc-100 rounded-2xl cursor-pointer hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-4">
                  <input type="radio" name="payment" className="w-5 h-5 text-primary" />
                  <span className="font-bold">Debit Card</span>
                </div>
                <div className="w-8 h-5 bg-zinc-100 rounded" />
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary Sticky */}
        <div className="lg:sticky lg:top-32 h-fit space-y-8">
          <div className="bg-zinc-900 text-white p-10 rounded-[3rem] shadow-2xl space-y-8">
            <h3 className="text-2xl font-bold">Your Order</h3>
            
            <div className="space-y-6 max-h-64 overflow-y-auto pr-4 custom-scrollbar">
              {cart.map(item => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex justify-between items-center gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-white/10">
                      <img src={item.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="text-xs opacity-50 uppercase tracking-widest">{item.selectedSize} x {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-bold">₦ {(item.priceMin * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="h-px bg-white/10" />

            <div className="space-y-4">
              <div className="flex justify-between opacity-60">
                <span>Subtotal</span>
                <span>₦ {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between opacity-60">
                <span>Shipping</span>
                <span>₦ 5,000</span>
              </div>
              <div className="flex justify-between text-2xl font-bold pt-4">
                <span>Total</span>
                <span className="text-primary">₦ {(subtotal + 5000).toLocaleString()}</span>
              </div>
            </div>

            <button className="w-full bg-primary text-white py-5 rounded-2xl font-bold text-xl shadow-xl hover:scale-[1.02] transition-transform">
              Complete Purchase
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-bg-main">
      <Header />
      
      <main className="flex-1 py-12 md:py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {currentPage === 'landing' && <LandingPage />}
            {currentPage === 'shop' && <ShopPage />}
            {currentPage === 'product' && <ProductDetailPage />}
            {currentPage === 'cart' && <CartPage />}
            {currentPage === 'checkout' && <CheckoutPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-[60] md:hidden"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-white z-[70] p-10 shadow-xl md:hidden"
            >
              <div className="flex justify-end mb-12">
                <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
                  <Plus className="w-10 h-10 rotate-45" />
                </button>
              </div>
              <nav className="space-y-8 text-2xl font-bold">
                <div onClick={() => { setCurrentPage('landing'); setIsMenuOpen(false); }} className="cursor-pointer hover:text-primary transition-colors">Home</div>
                <div onClick={() => { setCurrentPage('shop'); setIsMenuOpen(false); }} className="cursor-pointer hover:text-primary transition-colors">Shop</div>
                <div className="cursor-pointer hover:text-primary transition-colors">About Us</div>
                <div className="cursor-pointer hover:text-primary transition-colors">Contact</div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
