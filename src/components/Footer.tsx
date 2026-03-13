import { Link } from "react-router-dom";
import { Home, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white">
                <Home size={20} />
              </div>
              <span className="text-2xl font-display font-bold tracking-tight">NaijaRent</span>
            </Link>
            <p className="text-slate-400 leading-relaxed mb-8">
              Nigeria's most trusted platform for premium house rentals. We connect you with verified properties in the best locations.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-display font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><Link to="/" className="hover:text-brand-primary transition-colors">Home</Link></li>
              <li><Link to="/explore" className="hover:text-brand-primary transition-colors">Explore Properties</Link></li>
              <li><Link to="/about" className="hover:text-brand-primary transition-colors">About Us</Link></li>
              <li><Link to="/blog" className="hover:text-brand-primary transition-colors">Real Estate Blog</Link></li>
              <li><Link to="/contact" className="hover:text-brand-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-display font-bold mb-6">Property Types</h4>
            <ul className="space-y-4 text-slate-400">
              <li><Link to="/explore?type=Apartment" className="hover:text-brand-primary transition-colors">Apartments</Link></li>
              <li><Link to="/explore?type=Duplex" className="hover:text-brand-primary transition-colors">Duplexes</Link></li>
              <li><Link to="/explore?type=Penthouse" className="hover:text-brand-primary transition-colors">Penthouses</Link></li>
              <li><Link to="/explore?type=Studio" className="hover:text-brand-primary transition-colors">Studio Apartments</Link></li>
              <li><Link to="/explore?type=Commercial" className="hover:text-brand-primary transition-colors">Commercial Spaces</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-display font-bold mb-6">Contact Info</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-brand-primary shrink-0" />
                <span>123 Admiralty Way, Lekki Phase 1, Lagos, Nigeria</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-brand-primary shrink-0" />
                <span>+234 800 NAIJARENT</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-brand-primary shrink-0" />
                <span>hello@naijarent.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-500">
          <p>© 2026 NaijaRent. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
