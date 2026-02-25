import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type BookingId = bigint;
export type Time = bigint;
export type CustomerId = bigint;
export interface Booking {
    id: BookingId;
    customerName: string;
    status: BookingStatus;
    issueDescription: string;
    customerMobile: string;
    preferredDate: Time;
    customerId: CustomerId;
    brand: Brand;
    deviceModel: string;
}
export interface UserProfile {
    fullName: string;
    mobileNumber: string;
}
export enum BookingStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    confirmed = "confirmed",
    inProgress = "inProgress"
}
export enum Brand {
    nothing = "nothing",
    onePlus = "onePlus",
    samsung = "samsung",
    xiaomi = "xiaomi",
    motorola = "motorola",
    realme = "realme"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createBooking(customerId: CustomerId, brand: Brand, deviceModel: string, issueDescription: string, preferredDate: Time): Promise<BookingId>;
    getAllBookings(): Promise<Array<Booking>>;
    getBooking(bookingId: BookingId): Promise<Booking>;
    getBookingsByCustomerMobile(mobileNumber: string): Promise<Array<Booking>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCustomer(customerId: CustomerId): Promise<UserProfile>;
    getCustomerByMobile(mobileNumber: string): Promise<UserProfile | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    registerCustomer(fullName: string, mobileNumber: string): Promise<CustomerId>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateBookingStatus(bookingId: BookingId, status: BookingStatus): Promise<void>;
}
