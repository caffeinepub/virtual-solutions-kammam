import React from 'react';
import { Link } from '@tanstack/react-router';
import { useAuth } from '../context/AuthContext';
import BrandBadges from '../components/BrandBadges';
import { Button } from '@/components/ui/button';
import { Wrench, Phone, Star, Shield, Clock, CheckCircle2, ChevronRight } from 'lucide-react';

const FEATURES = [
  { icon: <Shield size={22} className="text-teal-500" />, title: 'Authorised Centre', desc: 'Official service centre for 6 top brands' },
  { icon: <Clock size={22} className="text-teal-500" />, title: 'Quick Turnaround', desc: 'Fast repairs with genuine spare parts' },
  { icon: <Star size={22} className="text-teal-500" />, title: 'Expert Technicians', desc: 'Certified professionals for all repairs' },
  { icon: <CheckCircle2 size={22} className="text-teal-500" />, title: 'Warranty on Repairs', desc: 'All repairs come with service warranty' },
];

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-navy text-white">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('/assets/generated/hero-banner.dim_1200x400.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-navy-900/60" />
        <div className="relative container mx-auto px-4 py-16 md:py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-teal-500/20 border border-teal-500/30 rounded-full px-4 py-1.5 text-teal-300 text-sm font-medium mb-6">
            <Shield size={14} />
            Authorised Service Centre
          </div>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl mb-3 leading-tight">
            Virtual Solutions
            <span className="block text-gradient-teal">Kammam</span>
          </h1>
          <p className="text-white/70 text-lg mb-2">
            Expert Mobile Repair & Service
          </p>
          <p className="text-white/50 text-sm mb-8">
            Owned by <span className="text-teal-400 font-semibold">Y Harish Reddy</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to={isAuthenticated ? '/booking' : '/login'}>
              <Button
                size="lg"
                className="bg-teal-500 hover:bg-teal-400 text-navy-900 font-bold px-8 gap-2 shadow-teal"
              >
                <Wrench size={18} />
                Book a Service
                <ChevronRight size={16} />
              </Button>
            </Link>
            {!isAuthenticated && (
              <Link to="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 hover:text-white bg-transparent gap-2"
                >
                  <Phone size={18} />
                  Login with Mobile
                </Button>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-14 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2">
              Brands We Service
            </h2>
            <p className="text-muted-foreground">
              Authorised repairs for all major smartphone brands
            </p>
          </div>
          <BrandBadges />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-14 bg-navy-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2">
              Why Choose Us?
            </h2>
            <p className="text-muted-foreground">
              Trusted by thousands of customers in Kammam
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-6 border border-border shadow-card card-hover text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center mx-auto mb-4">
                  {f.icon}
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 gradient-navy text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display font-bold text-2xl md:text-3xl mb-3">
            Ready to Get Your Phone Fixed?
          </h2>
          <p className="text-white/60 mb-8 max-w-md mx-auto">
            Book your service appointment online in minutes. Fast, reliable, and hassle-free.
          </p>
          <Link to={isAuthenticated ? '/booking' : '/login'}>
            <Button
              size="lg"
              className="bg-teal-500 hover:bg-teal-400 text-navy-900 font-bold px-10 gap-2 shadow-teal"
            >
              <Wrench size={18} />
              Book a Service Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
