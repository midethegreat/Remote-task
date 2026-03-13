import { Property } from "../types";
import { MapPin, Bed, Bath, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
    >
      <Link to={`/property/${property.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-brand-primary">
              {property.type}
            </span>
          </div>
          {property.featured && (
            <div className="absolute top-4 right-4">
              <span className="bg-brand-primary text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Featured
              </span>
            </div>
          )}
        </div>
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-display font-bold text-slate-900 group-hover:text-brand-primary transition-colors">
              {property.title}
            </h3>
            <div className="bg-slate-50 p-2 rounded-full group-hover:bg-brand-primary group-hover:text-white transition-colors">
              <ArrowUpRight size={18} />
            </div>
          </div>
          
          <div className="flex items-center gap-1 text-slate-500 text-sm mb-4">
            <MapPin size={14} />
            <span>{property.location}</span>
          </div>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1.5 text-slate-600">
              <Bed size={18} className="text-brand-primary" />
              <span className="text-sm font-medium">{property.bedrooms} Beds</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-600">
              <Bath size={18} className="text-brand-primary" />
              <span className="text-sm font-medium">{property.bathrooms} Baths</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-slate-50">
            <div>
              <span className="text-2xl font-display font-bold text-brand-primary">
                ₦{property.price.toLocaleString()}
              </span>
              <span className="text-slate-400 text-sm"> / year</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
