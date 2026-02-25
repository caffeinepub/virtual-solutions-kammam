import React from 'react';
import { Link, useRouter } from '@tanstack/react-router';
import { useAuth } from '../context/AuthContext';
import { useGetBookingsByMobile } from '../hooks/useQueries';
import BookingCard from '../components/BookingCard';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Wrench, Phone, ClipboardList, PlusCircle } from 'lucide-react';

export default function CustomerDashboardPage() {
  const { customer, isAuthenticated } = useAuth();
  const router = useRouter();

  const { data: bookings, isLoading, error } = useGetBookingsByMobile(
    customer?.mobileNumber ?? null
  );

  if (!isAuthenticated || !customer) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center py-12 px-4">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
            <Phone size={28} className="text-muted-foreground" />
          </div>
          <h2 className="font-display font-bold text-xl mb-2">Login Required</h2>
          <p className="text-muted-foreground mb-6">Please login to view your bookings.</p>
          <Link to="/login">
            <Button className="bg-teal-500 hover:bg-teal-400 text-navy-900 font-bold">Login Now</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] py-10 px-4 bg-navy-50">
      <div className="container mx-auto max-w-3xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-in">
          <div>
            <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground">
              My Bookings
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Welcome, <span className="font-semibold text-foreground">{customer.fullName}</span>
              {' · '}
              <span className="font-mono">+91 {customer.mobileNumber}</span>
            </p>
          </div>
          <Link to="/booking">
            <Button className="bg-teal-500 hover:bg-teal-400 text-navy-900 font-bold gap-2 shrink-0">
              <PlusCircle size={18} />
              Book New Service
            </Button>
          </Link>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="grid gap-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-40 rounded-2xl" />
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-2xl p-6 text-center">
            <p className="text-destructive font-medium">Failed to load bookings. Please try again.</p>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !error && bookings && bookings.length === 0 && (
          <div className="bg-white rounded-3xl border border-border shadow-card p-12 text-center animate-fade-in">
            <div className="w-20 h-20 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-6">
              <ClipboardList size={36} className="text-teal-500" />
            </div>
            <h3 className="font-display font-bold text-xl text-foreground mb-2">No Bookings Yet</h3>
            <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
              You haven't booked any services yet. Book your first service appointment now!
            </p>
            <Link to="/booking">
              <Button className="bg-teal-500 hover:bg-teal-400 text-navy-900 font-bold gap-2">
                <Wrench size={18} />
                Book a Service
              </Button>
            </Link>
          </div>
        )}

        {/* Bookings list */}
        {!isLoading && !error && bookings && bookings.length > 0 && (
          <div className="grid gap-4">
            {[...bookings]
              .sort((a, b) => Number(b.id) - Number(a.id))
              .map((booking) => (
                <BookingCard key={booking.id.toString()} booking={booking} />
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
