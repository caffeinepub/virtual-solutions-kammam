import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Brand, BookingStatus, type Booking, type UserProfile } from '../backend';

// ---- Customer queries ----

export function useGetCustomerByMobile(mobileNumber: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ['customerByMobile', mobileNumber],
    queryFn: async () => {
      if (!actor || !mobileNumber) return null;
      return actor.getCustomerByMobile(mobileNumber);
    },
    enabled: !!actor && !isFetching && !!mobileNumber,
  });
}

export function useRegisterCustomer() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ fullName, mobileNumber }: { fullName: string; mobileNumber: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.registerCustomer(fullName, mobileNumber);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customerByMobile'] });
    },
  });
}

// ---- Booking queries ----

export function useGetBookingsByMobile(mobileNumber: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Booking[]>({
    queryKey: ['bookingsByMobile', mobileNumber],
    queryFn: async () => {
      if (!actor || !mobileNumber) return [];
      return actor.getBookingsByCustomerMobile(mobileNumber);
    },
    enabled: !!actor && !isFetching && !!mobileNumber,
  });
}

export function useCreateBooking() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      customerId,
      brand,
      deviceModel,
      issueDescription,
      preferredDate,
    }: {
      customerId: bigint;
      brand: Brand;
      deviceModel: string;
      issueDescription: string;
      preferredDate: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createBooking(customerId, brand, deviceModel, issueDescription, preferredDate);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookingsByMobile'] });
      queryClient.invalidateQueries({ queryKey: ['allBookings'] });
    },
  });
}

export function useGetAllBookings() {
  const { actor, isFetching } = useActor();
  return useQuery<Booking[]>({
    queryKey: ['allBookings'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateBookingStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ bookingId, status }: { bookingId: bigint; status: BookingStatus }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateBookingStatus(bookingId, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['allBookings'] });
      queryClient.invalidateQueries({ queryKey: ['bookingsByMobile'] });
    },
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ['isCallerAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}
