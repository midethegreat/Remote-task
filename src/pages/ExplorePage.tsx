import React from 'react';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { PROPERTIES } from '../constants';
import PropertyCard from '../components/PropertyCard';
import PropertySkeleton from '../components/Skeletons';
import { useAuth } from '../context/AuthContext';

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedType, setSelectedType] = React.useState('All');
  const [isLoading, setIsLoading] = React.useState(true);
  const { user } = useAuth();
  
  React.useEffect(() => {
    // Simulate data fetching
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  
  const propertyTypes = ['All', 'Apartment', 'Duplex', 'Penthouse', 'Studio'];
  
  const filteredProperties = PROPERTIES.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'All' || p.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className={`${user ? '' : 'pt-32'} pb-20 px-4`}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Explore Properties</h1>
          <p className="text-slate-600">Find your next home from our curated selection of premium rentals.</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search by location or property name..."
              className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap gap-3">
            {propertyTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-6 py-4 rounded-2xl font-medium transition-all ${
                  selectedType === type
                    ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-primary'
                }`}
              >
                {type}
              </button>
            ))}
            
            <button className="bg-white text-slate-600 border border-slate-200 px-6 py-4 rounded-2xl font-medium flex items-center gap-2 hover:border-brand-primary transition-all">
              <SlidersHorizontal size={18} />
              More Filters
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-slate-600 font-medium">
            Showing <span className="text-slate-900 font-bold">{filteredProperties.length}</span> properties
          </p>
          <div className="flex items-center gap-2 text-sm font-medium text-slate-600 cursor-pointer hover:text-brand-primary transition-colors">
            Sort by: <span className="text-slate-900 font-bold">Newest First</span>
            <ChevronDown size={16} />
          </div>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <PropertySkeleton key={i} />
            ))}
          </div>
        ) : filteredProperties.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-[40px] border border-dashed border-slate-200">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search size={32} className="text-slate-300" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-2">No properties found</h3>
            <p className="text-slate-500">Try adjusting your search or filters to find what you're looking for.</p>
            <button
              onClick={() => {setSearchQuery(''); setSelectedType('All');}}
              className="mt-6 text-brand-primary font-bold underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
