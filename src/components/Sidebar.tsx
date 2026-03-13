import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Search, 
  Heart, 
  Calendar, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  LayoutDashboard
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(true);
  const { logout } = useAuth();
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Explore', path: '/explore', icon: Search },
    { name: 'My Bookings', path: '/bookings', icon: Calendar },
    { name: 'Favorites', path: '/favorites', icon: Heart },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <motion.div
      animate={{ width: isExpanded ? 280 : 80 }}
      className="h-screen bg-white border-r border-slate-100 flex flex-col sticky top-0 z-40 transition-all duration-300"
    >
      {/* Logo Area */}
      <div className="p-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 bg-brand-primary rounded-xl flex-shrink-0 flex items-center justify-center text-white">
            <Home size={20} />
          </div>
          {isExpanded && (
            <span className="text-xl font-display font-bold tracking-tight text-brand-primary whitespace-nowrap">
              NaijaRent
            </span>
          )}
        </Link>
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="absolute -right-3 top-20 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 hover:text-brand-primary shadow-sm z-50"
      >
        {isExpanded ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      {/* Navigation Links */}
      <div className="flex-grow px-4 mt-8 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-4 p-3 rounded-2xl transition-all group ${
                isActive 
                  ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-brand-primary'
              }`}
            >
              <item.icon size={22} className={isActive ? 'text-white' : 'group-hover:text-brand-primary'} />
              {isExpanded && (
                <span className="font-medium whitespace-nowrap">{item.name}</span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Logout */}
      <div className="p-4 border-t border-slate-50">
        <button
          onClick={logout}
          className="w-full flex items-center gap-4 p-3 rounded-2xl text-slate-500 hover:bg-rose-50 hover:text-rose-500 transition-all group"
        >
          <LogOut size={22} />
          {isExpanded && <span className="font-medium">Logout</span>}
        </button>
      </div>
    </motion.div>
  );
}
