import React from 'react';
import { Link, useRouter } from '@tanstack/react-router';
import { useAuth } from '../context/AuthContext';
import { useGetAllBookings } from '../hooks/useQueries';
import AdminBookingRow from '../components/AdminBookingRow';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ShieldCheck, RefreshCw, ClipboardList, LogOut } from 'lucide-react';
import { BookingStatus } from '../backend';

const STATUS_COUNTS = (bookings: any[]) => ({
  total: bookings.length,
  pending: bookings.filter(b => (b.status as unknown as string) === BookingStatus.pending).length,
  inProgress: bookings.filter(b => (b.status as unknown as string) === BookingStatus.inProgress).length,
  completed: bookings.filter(b => (b.status as unknown as string) === BookingStatus.completed).length,
});

export default function AdminDashboardPage() {
  const { isAdmin, setIsAdmin } = useAuth();
  const router = useRouter();
  const { data: bookings, isLoading, error, refetch, isFetching } = useGetAllBookings();

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center py-12 px-4">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
            <ShieldCheck size={28} className="text-muted-foreground" />
          </div>
          <h2 className="font-display font-bold text-xl mb-2">Admin Access Required</h2>
          <p className="text-muted-foreground mb-6">Please login as admin to access this page.</p>
          <Link to="/admin/login">
            <Button className="bg-amber-500 hover:bg-amber-400 text-white font-bold">Admin Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  const stats = bookings ? STATUS_COUNTS(bookings) : null;

  return (
    <div className="min-h-[80vh] py-10 px-4 bg-navy-50">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
              <ShieldCheck size={20} className="text-amber-600" />
            </div>
            <div>
              <h1 className="font-display font-bold text-2xl text-foreground">Admin Dashboard</h1>
              <p className="text-muted-foreground text-sm">Virtual Solutions Kammam</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              disabled={isFetching}
              className="gap-1.5"
            >
              <RefreshCw size={14} className={isFetching ? 'animate-spin' : ''} />
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => { setIsAdmin(false); router.navigate({ to: '/' }); }}
              className="gap-1.5 text-red-600 border-red-200 hover:bg-red-50"
            >
              <LogOut size={14} />
              Exit Admin
            </Button>
          </div>
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 animate-fade-in">
            {[
              { label: 'Total Bookings', value: stats.total, color: 'text-navy-800', bg: 'bg-navy-50' },
              { label: 'Pending', value: stats.pending, color: 'text-yellow-700', bg: 'bg-yellow-50' },
              { label: 'In Progress', value: stats.inProgress, color: 'text-orange-700', bg: 'bg-orange-50' },
              { label: 'Completed', value: stats.completed, color: 'text-green-700', bg: 'bg-green-50' },
            ].map((stat) => (
              <div key={stat.label} className={`${stat.bg} rounded-2xl p-4 border border-border shadow-xs`}>
                <div className={`font-display font-bold text-3xl ${stat.color}`}>{stat.value}</div>
                <div className="text-muted-foreground text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-14 rounded-xl" />
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-2xl p-6 text-center">
            <p className="text-destructive font-medium">
              Failed to load bookings. Make sure you have admin privileges.
            </p>
          </div>
        )}

        {/* Empty */}
        {!isLoading && !error && bookings && bookings.length === 0 && (
          <div className="bg-white rounded-3xl border border-border shadow-card p-12 text-center">
            <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-6">
              <ClipboardList size={36} className="text-muted-foreground" />
            </div>
            <h3 className="font-display font-bold text-xl text-foreground mb-2">No Bookings Yet</h3>
            <p className="text-muted-foreground">No service bookings have been made yet.</p>
          </div>
        )}

        {/* Table */}
        {!isLoading && !error && bookings && bookings.length > 0 && (
          <div className="bg-white rounded-2xl border border-border shadow-card overflow-hidden animate-fade-in">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h2 className="font-display font-semibold text-foreground">
                All Bookings ({bookings.length})
              </h2>
            </div>
            <ScrollArea className="w-full">
              <div className="min-w-[900px]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-muted/50 border-b border-border">
                      <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wide">ID</th>
                      <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wide">Customer</th>
                      <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wide">Brand</th>
                      <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wide">Model</th>
                      <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wide">Issue</th>
                      <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wide">Date</th>
                      <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wide">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <AdminBookingRow key={booking.id.toString()} booking={booking} />
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollArea>
          </div>
        )}
      </div>
    </div>
  );
}
