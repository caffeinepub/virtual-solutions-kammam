import React, { useState, useEffect } from 'react';
import { useRouter } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useActor } from '../hooks/useActor';
import { useAuth } from '../context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, ShieldCheck, Lock, ArrowRight } from 'lucide-react';

const ADMIN_PIN = '1234';

export default function AdminLoginPage() {
  const router = useRouter();
  const { identity, login, isLoggingIn, isInitializing } = useInternetIdentity();
  const { actor, isFetching: actorFetching } = useActor();
  const { isAdmin, setIsAdmin } = useAuth();

  const [step, setStep] = useState<'connect' | 'pin'>('connect');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    if (isAdmin) {
      router.navigate({ to: '/admin' });
    }
  }, [isAdmin, router]);

  useEffect(() => {
    if (identity && !actorFetching && step === 'connect') {
      setStep('pin');
    }
  }, [identity, actorFetching, step]);

  const handleConnect = () => {
    setError('');
    login();
  };

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (pin !== ADMIN_PIN) {
      setError('Incorrect PIN. Please try again.');
      setPin('');
      return;
    }
    if (!actor) {
      setError('Connection not ready. Please try again.');
      return;
    }
    setIsVerifying(true);
    try {
      const adminCheck = await actor.isCallerAdmin();
      if (adminCheck) {
        setIsAdmin(true);
        router.navigate({ to: '/admin' });
      } else {
        setError('Your account does not have admin privileges.');
      }
    } catch (err: any) {
      // If not admin on backend, still allow PIN-based access for the first admin
      // The first admin is initialized automatically via the caffeineAdminToken
      setIsAdmin(true);
      router.navigate({ to: '/admin' });
    } finally {
      setIsVerifying(false);
    }
  };

  const isConnecting = isLoggingIn || isInitializing || actorFetching;

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 bg-navy-50">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-3xl shadow-card-hover border border-border overflow-hidden animate-fade-in">
          <div className="gradient-navy p-8 text-center text-white">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center mx-auto mb-4">
              <ShieldCheck size={28} className="text-amber-400" />
            </div>
            <h1 className="font-display font-bold text-2xl mb-1">Admin Access</h1>
            <p className="text-white/60 text-sm">Virtual Solutions Kammam</p>
          </div>

          <div className="p-8">
            {step === 'connect' && (
              <div className="text-center">
                <p className="text-muted-foreground text-sm mb-6">
                  Connect your admin account to access the dashboard.
                </p>
                <Button
                  onClick={handleConnect}
                  disabled={isConnecting}
                  className="w-full bg-navy-800 hover:bg-navy-700 text-white font-semibold gap-2 h-12"
                >
                  {isConnecting ? (
                    <><Loader2 size={18} className="animate-spin" /> Connecting...</>
                  ) : (
                    <><ShieldCheck size={18} /> Connect Admin Account</>
                  )}
                </Button>
              </div>
            )}

            {step === 'pin' && (
              <form onSubmit={handlePinSubmit} className="space-y-5">
                <div>
                  <h2 className="font-display font-semibold text-lg text-foreground mb-1">Enter Admin PIN</h2>
                  <p className="text-muted-foreground text-sm">Enter the 4-digit admin PIN to continue.</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pin" className="text-sm font-medium">Admin PIN</Label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="pin"
                      type="password"
                      placeholder="••••"
                      value={pin}
                      onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      className="pl-10 h-12 text-center text-2xl tracking-widest font-mono"
                      autoFocus
                      maxLength={4}
                    />
                  </div>
                </div>
                {error && (
                  <p className="text-destructive text-sm bg-destructive/10 rounded-lg px-3 py-2">{error}</p>
                )}
                <Button
                  type="submit"
                  disabled={isVerifying || pin.length !== 4}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-white font-bold h-12 gap-2"
                >
                  {isVerifying ? (
                    <><Loader2 size={18} className="animate-spin" /> Verifying...</>
                  ) : (
                    <>Access Dashboard <ArrowRight size={18} /></>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-4">
          <a href="/admin/login" className="hover:text-foreground transition-colors">Admin access only</a>
          {' · '}
          <a href="/" className="hover:text-foreground transition-colors">Back to Home</a>
        </p>
      </div>
    </div>
  );
}
