import { motion } from "motion/react";
import { Search, MapPin, Home as HomeIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { PROPERTIES } from "../constants";
import PropertyCard from "../components/PropertyCard";
import { useAuth } from "../context/AuthContext";

export default function LandingPage() {
  const featuredProperties = PROPERTIES.filter(p => p.featured);
  const { user } = useAuth();

  return (
    <div className={user ? '' : 'pt-24'}>
      {/* Hero Section */}
      <section className="relative px-4 py-12 md:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
              Find Your <span className="text-brand-primary italic serif font-normal">Perfect Home</span> in Nigeria.
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
              Discover premium rentals across Lagos, Abuja, and beyond. We curate the finest properties so you can find a place that truly feels like home.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/explore"
                className="bg-brand-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all shadow-lg shadow-brand-primary/30"
              >
                Explore Listings <Search size={20} />
              </Link>
              <Link
                to="/about"
                className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all"
              >
                How it Works
              </Link>
            </div>
            
            <div className="mt-12 flex items-center gap-8">
              <div>
                <p className="text-3xl font-display font-bold text-slate-900">500+</p>
                <p className="text-sm text-slate-500 uppercase tracking-wider font-medium">Properties</p>
              </div>
              <div className="w-px h-10 bg-slate-200"></div>
              <div>
                <p className="text-3xl font-display font-bold text-slate-900">12k+</p>
                <p className="text-sm text-slate-500 uppercase tracking-wider font-medium">Happy Renters</p>
              </div>
              <div className="w-px h-10 bg-slate-200"></div>
              <div>
                <p className="text-3xl font-display font-bold text-slate-900">15+</p>
                <p className="text-sm text-slate-500 uppercase tracking-wider font-medium">Cities</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
              <img
                src="https://picsum.photos/seed/hero-house/800/1000"
                alt="Luxury Nigerian Home"
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 z-20 glass p-6 rounded-3xl shadow-xl max-w-xs hidden lg:block">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Prime Locations</p>
                  <p className="text-xs text-slate-500">Lekki, Maitama, GRA & more</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 italic">"The easiest way to find a premium rental in Lagos. Highly recommended!"</p>
            </div>
            {/* Decorative elements */}
            <div className="absolute top-20 -right-10 w-40 h-40 bg-brand-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-brand-accent/10 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="px-4 py-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-brand-primary font-bold uppercase tracking-widest text-xs mb-2 block">Our Selection</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold">Featured Properties</h2>
            </div>
            <Link to="/explore" className="text-brand-primary font-bold flex items-center gap-2 group">
              View all listings <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {featuredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-display font-bold mb-6">Why Rent with NaijaRent?</h2>
            <p className="text-slate-600">We provide a seamless experience from discovery to moving in, ensuring transparency and quality at every step.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Verified Listings",
                desc: "Every property on our platform is physically verified by our team to ensure it matches the photos and description.",
                icon: <HomeIcon className="text-brand-primary" size={32} />
              },
              {
                title: "Secure Payments",
                desc: "Our escrow-style payment system ensures your money is safe until you've successfully moved into your new home.",
                icon: <div className="text-brand-primary font-bold text-2xl">₦</div>
              },
              {
                title: "Local Expertise",
                desc: "Our agents have deep knowledge of Nigerian neighborhoods, helping you find the perfect fit for your lifestyle.",
                icon: <MapPin className="text-brand-primary" size={32} />
              }
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-display font-bold mb-4">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
