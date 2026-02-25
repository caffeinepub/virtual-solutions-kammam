import React from 'react';
import { Booking, BookingStatus, Brand } from '../backend';
import { Badge } from '@/components/ui/badge';
import { Calendar, Smartphone, Tag, Hash, AlertCircle } from 'lucide-react';

const STATUS_CONFIG: Record<string, { label: string; className: string }> = {
  [BookingStatus.pending]:    { label: 'Pending',     className: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
  [BookingStatus.confirmed]:  { label: 'Confirmed',   className: 'bg-blue-100 text-blue-800 border-blue-200' },
  [BookingStatus.inProgress]: { label: 'In Progress', className: 'bg-orange-100 text-orange-800 border-orange-200' },
  [BookingStatus.completed]:  { label: 'Completed',   className: 'bg-green-100 text-green-800 border-green-200' },
  [BookingStatus.cancelled]:  { label: 'Cancelled',   className: 'bg-red-100 text-red-800 border-red-200' },
};

const BRAND_LABELS: Record<string, string> = {
  [Brand.xiaomi]:   'Xiaomi',
  [Brand.onePlus]:  'OnePlus',
  [Brand.realme]:   'Realme',
  [Brand.motorola]: 'Motorola',
  [Brand.nothing]:  'Nothing',
  [Brand.samsung]:  'Samsung',
};

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Date(ms).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

interface BookingCardProps {
  booking: Booking;
}

export default function BookingCard({ booking }: BookingCardProps) {
  const statusKey = booking.status as unknown as string;
  const statusConfig = STATUS_CONFIG[statusKey] || { label: statusKey, className: 'bg-gray-100 text-gray-800' };
  const brandLabel = BRAND_LABELS[booking.brand as unknown as string] || String(booking.brand);

  return (
    <div className="bg-white rounded-2xl border border-border shadow-card card-hover p-5 animate-fade-in">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-navy-800 flex items-center justify-center">
            <Hash size={14} className="text-teal-400" />
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Booking ID</div>
            <div className="font-display font-bold text-navy-800 text-sm">#{booking.id.toString()}</div>
          </div>
        </div>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusConfig.className}`}>
          {statusConfig.label}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2">
          <Tag size={14} className="text-teal-600 shrink-0" />
          <div>
            <div className="text-xs text-muted-foreground">Brand</div>
            <div className="font-semibold text-foreground">{brandLabel}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Smartphone size={14} className="text-teal-600 shrink-0" />
          <div>
            <div className="text-xs text-muted-foreground">Model</div>
            <div className="font-semibold text-foreground truncate">{booking.deviceModel}</div>
          </div>
        </div>
        <div className="flex items-center gap-2 col-span-2">
          <Calendar size={14} className="text-teal-600 shrink-0" />
          <div>
            <div className="text-xs text-muted-foreground">Preferred Date</div>
            <div className="font-semibold text-foreground">{formatDate(booking.preferredDate)}</div>
          </div>
        </div>
        <div className="col-span-2 flex items-start gap-2">
          <AlertCircle size={14} className="text-teal-600 shrink-0 mt-0.5" />
          <div>
            <div className="text-xs text-muted-foreground">Issue</div>
            <div className="text-foreground text-sm leading-snug">{booking.issueDescription}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
