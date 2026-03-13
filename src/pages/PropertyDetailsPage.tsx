import { useParams, Link } from "react-router-dom";
import { PROPERTIES } from "../constants";
import { Bed, Bath, MapPin, Check, ArrowLeft, Share2, Heart } from "lucide-react";
import { motion } from "motion/react";
import React from "react";
import { PropertyDetailsSkeleton } from "../components/Skeletons";
import { useAuth } from "../context/AuthContext";

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const [isLoading, setIsLoading] = React.useState(true);
  const { user } = useAuth();
  const property = PROPERTIES.find(p => p.id === id);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [id]);

  if (isLoading) return <PropertyDetailsSkeleton />;

  if (!property) {
    return (
      <div className={`${user ? '' : 'pt-32'} pb-20 text-center`}>
        <h2 className="text-2xl font-bold">Property not found</h2>
        <Link to="/explore" className="text-brand-primary underline mt-4 block">Back to explore</Link>
      </div>
    );
  }

  const handleBookViewing = async () => {
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyId: property.id, amount: property.price })
      });
      if (res.ok) {
        alert('Viewing booked successfully! Our agent will contact you.');
      } else {
        alert('Please sign in to book a viewing.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={`${user ? '' : 'pt-32'} pb-20 px-4`}>
      <div className="max-w-7xl mx-auto">
        <Link to="/explore" className="inline-flex items-center gap-2 text-slate-600 hover:text-brand-primary transition-colors mb-8 font-medium">
          <ArrowLeft size={20} /> Back to listings
        </Link>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-[40px] overflow-hidden mb-8 shadow-xl"
            >
              <img
                src={property.images[0]}
                alt={property.title}
                className="w-full aspect-video object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            <div className="flex flex-wrap gap-4 mb-8">
              {property.images.slice(1).map((img, i) => (
                <div key={i} className="w-32 h-24 rounded-2xl overflow-hidden shadow-md">
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>

            <div className="mb-10">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="bg-brand-primary/10 text-brand-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 inline-block">
                    {property.type}
                  </span>
                  <h1 className="text-4xl font-display font-bold text-slate-900">{property.title}</h1>
                </div>
                <div className="flex gap-2">
                  <button className="p-3 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:text-brand-primary transition-colors">
                    <Share2 size={20} />
                  </button>
                  <button className="p-3 rounded-2xl bg-white border border-slate-200 text-slate-600 hover:text-rose-500 transition-colors">
                    <Heart size={20} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 text-slate-500 mb-8">
                <MapPin size={18} />
                <span>{property.location}</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-white rounded-3xl border border-slate-100 mb-10">
                <div className="text-center">
                  <p className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Bedrooms</p>
                  <div className="flex items-center justify-center gap-2">
                    <Bed size={20} className="text-brand-primary" />
                    <span className="text-xl font-bold">{property.bedrooms}</span>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Bathrooms</p>
                  <div className="flex items-center justify-center gap-2">
                    <Bath size={20} className="text-brand-primary" />
                    <span className="text-xl font-bold">{property.bathrooms}</span>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Area</p>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-xl font-bold">2,400</span>
                    <span className="text-slate-500 text-sm">sqft</span>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Status</p>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-xl font-bold text-emerald-600">Available</span>
                  </div>
                </div>
              </div>

              <div className="mb-10">
                <h3 className="text-2xl font-display font-bold mb-4">Description</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {property.description}
                  <br /><br />
                  Experience luxury living at its finest. This property offers a perfect blend of comfort, style, and security. Located in one of the most sought-after areas, it provides easy access to major business hubs, shopping malls, and entertainment centers.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-display font-bold mb-6">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.amenities.map((amenity, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                      <div className="w-8 h-8 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary">
                        <Check size={16} />
                      </div>
                      <span className="font-medium text-slate-700">{amenity}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                    <div className="w-8 h-8 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary">
                      <Check size={16} />
                    </div>
                    <span className="font-medium text-slate-700">Water Supply</span>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                    <div className="w-8 h-8 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary">
                      <Check size={16} />
                    </div>
                    <span className="font-medium text-slate-700">Parking Space</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 glass p-8 rounded-[32px] shadow-xl">
              <div className="mb-8">
                <p className="text-slate-500 text-sm font-medium mb-1">Rental Price</p>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-4xl font-display font-bold text-brand-primary">₦{property.price.toLocaleString()}</h2>
                  <span className="text-slate-400">/ year</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <button 
                  onClick={handleBookViewing}
                  className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold hover:bg-opacity-90 transition-all shadow-lg shadow-brand-primary/20"
                >
                  Book a Viewing
                </button>
                <button className="w-full bg-white text-slate-900 border border-slate-200 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all">
                  Contact Agent
                </button>
              </div>

              <div className="pt-8 border-t border-slate-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-accent overflow-hidden">
                    <img src="https://picsum.photos/seed/agent/100/100" alt="Agent" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Segun Arinze</p>
                    <p className="text-xs text-slate-500">Premium Agent • 5 years exp.</p>
                  </div>
                </div>
                <p className="text-xs text-slate-400 text-center">
                  By clicking "Book a Viewing", you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
