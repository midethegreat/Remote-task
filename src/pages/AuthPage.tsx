import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Github, Chrome } from 'lucide-react';

interface AuthPageProps {
  mode: 'signin' | 'signup';
}

export default function AuthPage({ mode }: AuthPageProps) {
  const navigate = useNavigate();
  const isSignIn = mode === 'signin';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate('/explore');
  };

  const handleGoogleAuth = async () => {
    try {
      const res = await fetch('/api/auth/url');
      const { url } = await res.json();
      window.open(url, 'google_auth', 'width=600,height=700');
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
        navigate('/explore');
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [navigate]);

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4 bg-brand-secondary">
      <div className="max-w-5xl w-full grid md:grid-cols-2 bg-white rounded-[40px] overflow-hidden shadow-2xl border border-slate-100">
        {/* Form Side */}
        <div className="p-8 md:p-16">
          <div className="mb-10">
            <h1 className="text-4xl font-display font-bold mb-3">
              {isSignIn ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-slate-500">
              {isSignIn 
                ? 'Enter your details to access your account' 
                : 'Join NaijaRent to find your dream home today'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isSignIn && (
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all"
                    required
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-bold text-slate-700">Password</label>
                {isSignIn && (
                  <Link to="/forgot-password" title="Forgot Password" className="text-xs font-bold text-brand-primary hover:underline">
                    Forgot?
                  </Link>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all shadow-lg shadow-brand-primary/20"
            >
              {isSignIn ? 'Sign In' : 'Create Account'} <ArrowRight size={20} />
            </button>
          </form>

          <div className="mt-8">
            <div className="relative flex items-center justify-center mb-8">
              <hr className="w-full border-slate-200" />
              <span className="absolute bg-white px-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Or continue with</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={handleGoogleAuth}
                className="flex items-center justify-center gap-2 bg-white border border-slate-200 py-3 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-all"
              >
                <Chrome size={20} /> Google
              </button>
              <button className="flex items-center justify-center gap-2 bg-white border border-slate-200 py-3 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-all">
                <Github size={20} /> GitHub
              </button>
            </div>
          </div>

          <p className="mt-10 text-center text-slate-500 text-sm">
            {isSignIn ? "Don't have an account?" : "Already have an account?"}{' '}
            <Link
              to={isSignIn ? '/signup' : '/signin'}
              className="text-brand-primary font-bold hover:underline"
            >
              {isSignIn ? 'Sign Up' : 'Sign In'}
            </Link>
          </p>
        </div>

        {/* Image Side */}
        <div className="hidden md:block relative">
          <img
            src={isSignIn 
              ? "https://picsum.photos/seed/auth-in/800/1200" 
              : "https://picsum.photos/seed/auth-up/800/1200"}
            alt="Auth Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/80 to-transparent flex flex-col justify-end p-12 text-white">
            <h2 className="text-3xl font-display font-bold mb-4">
              {isSignIn ? 'Welcome back to the family.' : 'Start your journey with us.'}
            </h2>
            <p className="text-white/80 leading-relaxed">
              "NaijaRent made finding my home in Abuja so easy. The verification process gave me peace of mind."
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-accent"></div>
              <div>
                <p className="font-bold text-sm">Chidi Okafor</p>
                <p className="text-xs text-white/60">Verified Renter</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
