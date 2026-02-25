import React, { useState } from 'react';
import { Link, useRouter } from '@tanstack/react-router';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Wrench, Phone, LayoutDashboard, LogOut, LogIn, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { customer, isAuthenticated, logout, isAdmin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.navigate({ to: '/' });
    setMobileMenuOpen(false);
  };

  const navLinks = isAuthenticated
    ? [
        { to: '/dashboard', label: 'My Bookings', icon: <LayoutDashboard size={16} /> },
        { to: '/booking', label: 'Book Service', icon: <Wrench size={16} /> },
      ]
    : [
        { to: '/', label: 'Home', icon: null },
        { to: '/login', label: 'Login', icon: <LogIn size={16} /> },
      ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="gradient-navy text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-teal-500/40 group-hover:border-teal-400 transition-colors">
              <img
                src="/assets/generated/vs-logo.dim_256x256.png"
                alt="VS Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <div className="font-display font-bold text-base leading-tight text-white">Virtual Solutions</div>
              <div className="text-teal-400 text-xs font-medium">Kammam</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all"
                activeProps={{ className: 'text-teal-400 bg-white/10' }}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-amber-400 hover:text-amber-300 hover:bg-white/10 transition-all"
              >
                <ShieldCheck size={16} />
                Admin
              </Link>
            )}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated && customer && (
              <div className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-500/40 flex items-center justify-center">
                  <span className="text-teal-400 font-bold text-xs">
                    {customer.fullName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="text-white/80 font-medium">{customer.fullName}</span>
              </div>
            )}
            {isAuthenticated ? (
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="border-white/20 text-white hover:bg-white/10 hover:text-white bg-transparent gap-1.5"
              >
                <LogOut size={14} />
                Logout
              </Button>
            ) : (
              <Link to="/login">
                <Button size="sm" className="bg-teal-500 hover:bg-teal-400 text-navy-900 font-semibold gap-1.5">
                  <Phone size={14} />
                  Login
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-all"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-navy-800/95 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
              {isAuthenticated && customer && (
                <div className="flex items-center gap-2 px-3 py-2 mb-1 border-b border-white/10">
                  <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-500/40 flex items-center justify-center">
                    <span className="text-teal-400 font-bold text-xs">
                      {customer.fullName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">{customer.fullName}</div>
                    <div className="text-white/50 text-xs">{customer.mobileNumber}</div>
                  </div>
                </div>
              )}
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.icon}
                  {link.label}
                </Link>
              ))}
              {isAdmin && (
                <Link
                  to="/admin"
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-amber-400 hover:bg-white/10 transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <ShieldCheck size={16} />
                  Admin Dashboard
                </Link>
              )}
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-white/10 transition-all mt-1"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              ) : null}
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="gradient-navy text-white/60 py-8 mt-auto">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg overflow-hidden border border-teal-500/30">
                <img src="/assets/generated/vs-logo.dim_256x256.png" alt="VS" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-white font-display font-semibold text-sm">Virtual Solutions Kammam</div>
                <div className="text-teal-400/80 text-xs">Authorised Service Centre</div>
              </div>
            </div>
            <div className="text-center text-xs">
              <div className="text-white/40">Xiaomi · OnePlus · Realme · Motorola · Nothing · Samsung</div>
              <div className="mt-1">Owner: <span className="text-white/60">Y Harish Reddy</span></div>
            </div>
            <div className="text-xs text-center">
              <div>© {new Date().getFullYear()} Virtual Solutions Kammam</div>
              <div className="mt-1">
                Built with{' '}
                <span className="text-red-400">♥</span>{' '}
                using{' '}
                <a
                  href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname || 'virtual-solutions-kammam')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-400 hover:text-teal-300 transition-colors"
                >
                  caffeine.ai
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
