import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export interface CustomerSession {
  customerId: bigint;
  fullName: string;
  mobileNumber: string;
}

interface AuthContextValue {
  customer: CustomerSession | null;
  setCustomer: (customer: CustomerSession | null) => void;
  logout: () => void;
  isAuthenticated: boolean;
  // Admin state
  isAdmin: boolean;
  setIsAdmin: (v: boolean) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [customer, setCustomerState] = useState<CustomerSession | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const { clear } = useInternetIdentity();
  const queryClient = useQueryClient();

  const setCustomer = useCallback((c: CustomerSession | null) => {
    setCustomerState(c);
  }, []);

  const logout = useCallback(() => {
    setCustomerState(null);
    setIsAdmin(false);
    queryClient.clear();
    clear();
  }, [clear, queryClient]);

  return (
    <AuthContext.Provider
      value={{
        customer,
        setCustomer,
        logout,
        isAuthenticated: !!customer,
        isAdmin,
        setIsAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
