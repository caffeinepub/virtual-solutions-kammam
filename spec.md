# Specification

## Summary
**Goal:** Build a full-stack service booking website for "Virtual Solutions Kammam," an authorised mobile phone repair centre, allowing customers to log in by mobile number, book repair services, and track booking status, with an admin dashboard for managing all bookings.

**Planned changes:**
- Backend data models and logic for customers (register, lookup by mobile number) and service bookings (create, retrieve, list all, update status)
- Customer authentication flow using 10-digit mobile number; new users prompted to enter their name to register; session stored in React state with logout option
- Public landing page displaying business name "Virtual Solutions Kammam", owner "Y Harish Reddy", tagline "Authorised Service Centre", all six supported brands (Xiaomi, OnePlus, Realme, Motorola, Nothing, Samsung) as styled badge cards, and a CTA button to book/login
- Service booking form (brand dropdown, device model, issue description, preferred date) accessible only to logged-in customers, with confirmation message showing booking ID on success
- Customer dashboard listing all bookings for the logged-in mobile number, each showing booking ID, brand, model, issue, date, and colour-coded status (Pending=yellow, Confirmed=blue, In Progress=orange, Completed=green, Cancelled=red), plus a "Book New Service" button
- Admin dashboard at `/admin` protected by a hardcoded PIN, listing all bookings across all customers with a per-booking status dropdown to update status
- Cohesive dark navy and white theme with teal accent, card-based layouts, modern sans-serif typography, hover transitions, and full mobile responsiveness

**User-visible outcome:** Customers can visit the site, log in with their mobile number, book a phone repair service, and track their booking statuses on their dashboard. The shop owner can log into the admin panel with a PIN to view all bookings and update their statuses.
