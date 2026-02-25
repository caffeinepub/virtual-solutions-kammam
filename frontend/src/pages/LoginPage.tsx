import React, { useState, useEffect } from 'react';
import { useRouter } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useActor } from '../hooks/useActor';
import { useAuth } from '../context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Phone, User, ArrowRight, Shield } from 'lucide-react';

type Step = 'connect' | 'mobile' | 'register' | 'loading';

export default function LoginPage() {
  const router = useRouter();
  const { identity, login, isLoggingIn, isInitializing } = useInternetIdentity();
  const { actor, isFetching: actorFetching } = useActor();
  const { setCustomer, isAuthenticated } = useAuth();

  const [step, setStep] = useState<Step>('connect');
  const [mobile, setMobile] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.navigate({ to: '/dashboard' });
    }
  }, [isAuthenticated, router]);

  // Once identity is available, move to mobile step
  useEffect(() => {
    if (identity && !actorFetching && step === 'connect') {
      setStep('mobile');
    }
  }, [identity, actorFetching, step]);

  const handleConnect = () => {
    setError('');
    login();
  };

  const validateMobile = (num: string) => /^[6-9]\d{9}$/.test(num);

  const handleMobileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!validateMobile(mobile)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!actor) {
      setError('Connection not ready. Please try again.');
      return;
    }
    setIsProcessing(true);
    try {
      const existing = await actor.getCustomerByMobile(mobile);
      if (existing) {
        // Find the customer ID
        const customerId = await actor.registerCustomer(existing.fullName, mobile);
        setCustomer({ customerId, fullName: existing.fullName, mobileNumber: mobile });
        router.navigate({ to: '/dashboard' });
      } else {
        setStep('register');
      }
    } catch (err: any) {
      setError(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!actor) {
      setError('Connection not ready. Please try again.');
      return;
    }
    setIsProcessing(true);
    try {
      const customerId = await actor.registerCustomer(name.trim(), mobile);
      setCustomer({ customerId, fullName: name.trim(), mobileNumber: mobile });
      router.navigate({ to: '/dashboard' });
    } catch (err: any) {
      setError(err?.message || 'Registration failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const isConnecting = isLoggingIn || isInitializing || actorFetching;

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 bg-navy-50">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-card-hover border border-border overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="gradient-navy p-8 text-center text-white">
            <div className="w-16 h-16 rounded-2xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center mx-auto mb-4">
              <Phone size={28} className="text-teal-400" />
            </div>
            <h1 className="font-display font-bold text-2xl mb-1">Welcome Back</h1>
            <p className="text-white/60 text-sm">Virtual Solutions Kammam</p>
          </div>

          <div className="p-8">
            {/* Step: Connect */}
            {step === 'connect' && (
              <div className="text-center">
                <p className="text-muted-foreground text-sm mb-6">
                  Connect securely to access your service bookings and manage appointments.
                </p>
                <Button
                  onClick={handleConnect}
                  disabled={isConnecting}
                  className="w-full bg-navy-800 hover:bg-navy-700 text-white font-semibold gap-2 h-12"
                >
                  {isConnecting ? (
                    <><Loader2 size={18} className="animate-spin" /> Connecting...</>
                  ) : (
                    <><Shield size={18} /> Connect Securely</>
                  )}
                </Button>
                <p className="text-xs text-muted-foreground mt-4">
                  Secure authentication powered by Internet Computer
                </p>
              </div>
            )}

            {/* Step: Mobile */}
            {step === 'mobile' && (
              <form onSubmit={handleMobileSubmit} className="space-y-5">
                <div>
                  <h2 className="font-display font-semibold text-lg text-foreground mb-1">Enter Mobile Number</h2>
                  <p className="text-muted-foreground text-sm">We'll look up your account or create a new one.</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mobile" className="text-sm font-medium">Mobile Number</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium">+91</span>
                    <Input
                      id="mobile"
                      type="tel"
                      placeholder="9876543210"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className="pl-12 h-12 text-base font-mono tracking-wider"
                      autoFocus
                      maxLength={10}
                    />
                  </div>
                </div>
                {error && (
                  <p className="text-destructive text-sm bg-destructive/10 rounded-lg px-3 py-2">{error}</p>
                )}
                <Button
                  type="submit"
                  disabled={isProcessing || mobile.length !== 10}
                  className="w-full bg-teal-500 hover:bg-teal-400 text-navy-900 font-bold h-12 gap-2"
                >
                  {isProcessing ? (
                    <><Loader2 size={18} className="animate-spin" /> Checking...</>
                  ) : (
                    <>Continue <ArrowRight size={18} /></>
                  )}
                </Button>
              </form>
            )}

            {/* Step: Register */}
            {step === 'register' && (
              <form onSubmit={handleRegister} className="space-y-5">
                <div>
                  <h2 className="font-display font-semibold text-lg text-foreground mb-1">Create Account</h2>
                  <p className="text-muted-foreground text-sm">
                    Mobile <span className="font-mono font-semibold text-foreground">+91 {mobile}</span> is new. Enter your name to register.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-10 h-12"
                      autoFocus
                    />
                  </div>
                </div>
                {error && (
                  <p className="text-destructive text-sm bg-destructive/10 rounded-lg px-3 py-2">{error}</p>
                )}
                <Button
                  type="submit"
                  disabled={isProcessing || !name.trim()}
                  className="w-full bg-teal-500 hover:bg-teal-400 text-navy-900 font-bold h-12 gap-2"
                >
                  {isProcessing ? (
                    <><Loader2 size={18} className="animate-spin" /> Registering...</>
                  ) : (
                    <>Register & Continue <ArrowRight size={18} /></>
                  )}
                </Button>
                <button
                  type="button"
                  onClick={() => { setStep('mobile'); setError(''); }}
                  className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  ← Use a different number
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
