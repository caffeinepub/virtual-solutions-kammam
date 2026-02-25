import React, { useState } from 'react';
import { Booking, BookingStatus, Brand } from '../backend';
import { useUpdateBookingStatus } from '../hooks/useQueries';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2 } from 'lucide-react';

const STATUS_OPTIONS = [
  { value: BookingStatus.pending,    label: 'Pending' },
  { value: BookingStatus.confirmed,  label: 'Confirmed' },
  { value: BookingStatus.inProgress, label: 'In Progress' },
  { value: BookingStatus.completed,  label: 'Completed' },
  { value: BookingStatus.cancelled,  label: 'Cancelled' },
];

const STATUS_COLORS: Record<string, string> = {
  [BookingStatus.pending]:    'text-yellow-700 bg-yellow-50',
  [BookingStatus.confirmed]:  'text-blue-700 bg-blue-50',
  [BookingStatus.inProgress]: 'text-orange-700 bg-orange-50',
  [BookingStatus.completed]:  'text-green-700 bg-green-50',
  [BookingStatus.cancelled]:  'text-red-700 bg-red-50',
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

interface AdminBookingRowProps {
  booking: Booking;
}

export default function AdminBookingRow({ booking }: AdminBookingRowProps) {
  const updateStatus = useUpdateBookingStatus();
  const statusKey = booking.status as unknown as string;
  const brandLabel = BRAND_LABELS[booking.brand as unknown as string] || String(booking.brand);

  const handleStatusChange = (newStatus: string) => {
    updateStatus.mutate({
      bookingId: booking.id,
      status: newStatus as BookingStatus,
    });
  };

  return (
    <tr className="border-b border-border hover:bg-muted/30 transition-colors">
      <td className="px-4 py-3 text-sm font-mono font-semibold text-navy-700">#{booking.id.toString()}</td>
      <td className="px-4 py-3">
        <div className="text-sm font-semibold text-foreground">{booking.customerName}</div>
        <div className="text-xs text-muted-foreground">{booking.customerMobile}</div>
      </td>
      <td className="px-4 py-3 text-sm text-foreground">{brandLabel}</td>
      <td className="px-4 py-3 text-sm text-foreground">{booking.deviceModel}</td>
      <td className="px-4 py-3 text-sm text-foreground max-w-[180px]">
        <span className="truncate block" title={booking.issueDescription}>{booking.issueDescription}</span>
      </td>
      <td className="px-4 py-3 text-sm text-foreground whitespace-nowrap">{formatDate(booking.preferredDate)}</td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <Select
            value={statusKey}
            onValueChange={handleStatusChange}
            disabled={updateStatus.isPending}
          >
            <SelectTrigger className={`w-36 text-xs font-semibold h-8 ${STATUS_COLORS[statusKey] || ''}`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value} className="text-xs">
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {updateStatus.isPending && <Loader2 size={14} className="animate-spin text-teal-600" />}
        </div>
      </td>
    </tr>
  );
}
