import React, { useState } from 'react';
import { Link, useRouter } from '@tanstack/react-router';
import { useAuth } from '../context/AuthContext';
import { useCreateBooking } from '../hooks/useQueries';
import { Brand } from '../backend';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2, CheckCircle2, Wrench, ArrowLeft, Calendar } from 'lucide-react';

const BRANDS = [
  { value: Brand.xiaomi,   label: 'Xiaomi' },
  { value: Brand.onePlus,  label: 'OnePlus' },
  { value: Brand.realme,   label: 'Realme' },
  { value: Brand.motorola, label: 'Motorola' },
  { value: Brand.nothing,  label: 'Nothing' },
  { value: Brand.samsung,  label: 'Samsung' },
];

export default function BookingFormPage() {
  const { customer, isAuthenticated } = useAuth();
  const router = useRouter();
  const createBooking = useCreateBooking();

  const [brand, setBrand] = useState<Brand | ''>('');
  const [deviceModel, setDeviceModel] = useState('');
  const [issueDescription, setIssueDescription] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successBookingId, setSuccessBookingId] = useState<bigint | null>(null);

  if (!isAuthenticated || !customer) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center py-12 px-4">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
            <Wrench size={28} className="text-muted-foreground" />
          </div>
          <h2 className="font-display font-bold text-xl mb-2">Login Required</h2>
          <p className="text-muted-foreground mb-6">Please login to book a service.</p>
          <Link to="/login">
            <Button className="bg-teal-500 hover:bg-teal-400 text-navy-900 font-bold">Login Now</Button>
          </Link>
        </div>
      </div>
    );
  }

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!brand) newErrors.brand = 'Please select a brand.';
    if (!deviceModel.trim()) newErrors.deviceModel = 'Please enter the device model.';
    if (!issueDescription.trim()) newErrors.issueDescription = 'Please describe the issue.';
    if (!preferredDate) newErrors.preferredDate = 'Please select a preferred date.';
    else {
      const selected = new Date(preferredDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) newErrors.preferredDate = 'Please select a future date.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const dateMs = new Date(preferredDate).getTime();
    const dateNs = BigInt(dateMs) * BigInt(1_000_000);

    try {
      const bookingId = await createBooking.mutateAsync({
        customerId: customer.customerId,
        brand: brand as Brand,
        deviceModel: deviceModel.trim(),
        issueDescription: issueDescription.trim(),
        preferredDate: dateNs,
      });
      setSuccessBookingId(bookingId);
    } catch (err: any) {
      setErrors({ submit: err?.message || 'Failed to create booking. Please try again.' });
    }
  };

  if (successBookingId !== null) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center py-12 px-4 bg-navy-50">
        <div className="w-full max-w-md text-center animate-fade-in">
          <div className="bg-white rounded-3xl shadow-card-hover border border-border p-10">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} className="text-green-600" />
            </div>
            <h2 className="font-display font-bold text-2xl text-foreground mb-2">Booking Confirmed!</h2>
            <p className="text-muted-foreground mb-4">Your service request has been submitted successfully.</p>
            <div className="bg-teal-50 border border-teal-200 rounded-2xl px-6 py-4 mb-6">
              <div className="text-xs text-teal-600 font-medium mb-1">Booking ID</div>
              <div className="font-display font-bold text-3xl text-teal-700">#{successBookingId.toString()}</div>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              We'll confirm your appointment shortly. You can track the status in your dashboard.
            </p>
            <div className="flex flex-col gap-3">
              <Link to="/dashboard">
                <Button className="w-full bg-teal-500 hover:bg-teal-400 text-navy-900 font-bold">
                  View My Bookings
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={() => {
                  setSuccessBookingId(null);
                  setBrand('');
                  setDeviceModel('');
                  setIssueDescription('');
                  setPreferredDate('');
                }}
                className="w-full"
              >
                Book Another Service
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] py-10 px-4 bg-navy-50">
      <div className="container mx-auto max-w-xl">
        <div className="mb-6">
          <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-card border border-border overflow-hidden animate-fade-in">
          <div className="gradient-navy p-6 text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center">
                <Wrench size={20} className="text-teal-400" />
              </div>
              <div>
                <h1 className="font-display font-bold text-xl">Book a Service</h1>
                <p className="text-white/60 text-sm">Hello, {customer.fullName}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Brand */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Brand *</Label>
              <Select value={brand} onValueChange={(v) => setBrand(v as Brand)}>
                <SelectTrigger className={`h-11 ${errors.brand ? 'border-destructive' : ''}`}>
                  <SelectValue placeholder="Select your phone brand" />
                </SelectTrigger>
                <SelectContent>
                  {BRANDS.map((b) => (
                    <SelectItem key={b.value} value={b.value}>{b.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.brand && <p className="text-destructive text-xs">{errors.brand}</p>}
            </div>

            {/* Device Model */}
            <div className="space-y-2">
              <Label htmlFor="model" className="text-sm font-medium">Device Model *</Label>
              <Input
                id="model"
                placeholder="e.g. Redmi Note 12, Galaxy S23"
                value={deviceModel}
                onChange={(e) => setDeviceModel(e.target.value)}
                className={`h-11 ${errors.deviceModel ? 'border-destructive' : ''}`}
              />
              {errors.deviceModel && <p className="text-destructive text-xs">{errors.deviceModel}</p>}
            </div>

            {/* Issue Description */}
            <div className="space-y-2">
              <Label htmlFor="issue" className="text-sm font-medium">Issue Description *</Label>
              <Textarea
                id="issue"
                placeholder="Describe the problem with your device (e.g. screen cracked, battery draining fast, not charging...)"
                value={issueDescription}
                onChange={(e) => setIssueDescription(e.target.value)}
                className={`min-h-[100px] resize-none ${errors.issueDescription ? 'border-destructive' : ''}`}
              />
              {errors.issueDescription && <p className="text-destructive text-xs">{errors.issueDescription}</p>}
            </div>

            {/* Preferred Date */}
            <div className="space-y-2">
              <Label htmlFor="date" className="text-sm font-medium">Preferred Appointment Date *</Label>
              <div className="relative">
                <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                <Input
                  id="date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className={`h-11 pl-10 ${errors.preferredDate ? 'border-destructive' : ''}`}
                />
              </div>
              {errors.preferredDate && <p className="text-destructive text-xs">{errors.preferredDate}</p>}
            </div>

            {errors.submit && (
              <p className="text-destructive text-sm bg-destructive/10 rounded-lg px-3 py-2">{errors.submit}</p>
            )}

            <Button
              type="submit"
              disabled={createBooking.isPending}
              className="w-full bg-teal-500 hover:bg-teal-400 text-navy-900 font-bold h-12 gap-2"
            >
              {createBooking.isPending ? (
                <><Loader2 size={18} className="animate-spin" /> Submitting...</>
              ) : (
                <><Wrench size={18} /> Submit Booking</>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
