import Map "mo:core/Map";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type Brand = {
    #xiaomi;
    #onePlus;
    #realme;
    #motorola;
    #nothing;
    #samsung;
  };

  public type CustomerId = Nat;
  public type BookingId = Nat;

  public type BookingStatus = {
    #pending;
    #confirmed;
    #inProgress;
    #completed;
    #cancelled;
  };

  public type UserProfile = {
    fullName : Text;
    mobileNumber : Text;
  };

  public type Booking = {
    id : BookingId;
    customerId : CustomerId;
    customerName : Text;
    customerMobile : Text;
    brand : Brand;
    deviceModel : Text;
    issueDescription : Text;
    preferredDate : Time.Time;
    status : BookingStatus;
  };

  var nextCustomerId : CustomerId = 1;
  var nextBookingId : BookingId = 1;

  let customers = Map.empty<CustomerId, UserProfile>();
  let bookings = Map.empty<BookingId, Booking>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // ---- User profile functions (required by frontend) ----

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can get their profile");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // ---- Customer functions ----

  public shared ({ caller }) func registerCustomer(fullName : Text, mobileNumber : Text) : async CustomerId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can register as a customer");
    };

    // Check for existing customer with same mobile number
    for ((id, customer) in customers.entries()) {
      if (customer.mobileNumber == mobileNumber) {
        return id;
      };
    };

    // Create new customer
    let id = nextCustomerId;
    nextCustomerId += 1;

    let customer : UserProfile = {
      fullName;
      mobileNumber;
    };
    customers.add(id, customer);
    id;
  };

  public query ({ caller }) func getCustomerByMobile(mobileNumber : Text) : async ?UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can look up customers");
    };
    customers.values().find(func(c : UserProfile) : Bool { c.mobileNumber == mobileNumber });
  };

  public query ({ caller }) func getCustomer(customerId : CustomerId) : async UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can retrieve customer details");
    };
    switch (customers.get(customerId)) {
      case (null) { Runtime.trap("Customer does not exist") };
      case (?customer) { customer };
    };
  };

  // ---- Booking functions ----

  public shared ({ caller }) func createBooking(
    customerId : CustomerId,
    brand : Brand,
    deviceModel : Text,
    issueDescription : Text,
    preferredDate : Time.Time,
  ) : async BookingId {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can create bookings");
    };

    let customer = switch (customers.get(customerId)) {
      case (?c) { c };
      case (null) {
        Runtime.trap("Customer does not exist");
      };
    };

    let id = nextBookingId;
    nextBookingId += 1;

    let booking : Booking = {
      id;
      customerId;
      customerName = customer.fullName;
      customerMobile = customer.mobileNumber;
      brand;
      deviceModel;
      issueDescription;
      preferredDate;
      status = #pending;
    };

    bookings.add(id, booking);
    id;
  };

  public query ({ caller }) func getBookingsByCustomerMobile(mobileNumber : Text) : async [Booking] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can view bookings");
    };
    bookings.values().toArray().filter(
      func(booking : Booking) : Bool {
        booking.customerMobile == mobileNumber;
      }
    );
  };

  public query ({ caller }) func getAllBookings() : async [Booking] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list all bookings");
    };
    bookings.values().toArray().sort(
      func(a : Booking, b : Booking) : Order.Order {
        Int.compare(a.preferredDate, b.preferredDate);
      }
    );
  };

  public shared ({ caller }) func updateBookingStatus(bookingId : BookingId, status : BookingStatus) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update booking status");
    };

    let booking = switch (bookings.get(bookingId)) {
      case (?b) { b };
      case (null) {
        Runtime.trap("Booking does not exist");
      };
    };

    let updatedBooking : Booking = {
      booking with
      status;
    };

    bookings.add(bookingId, updatedBooking);
  };

  public query ({ caller }) func getBooking(bookingId : BookingId) : async Booking {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can retrieve booking details");
    };
    switch (bookings.get(bookingId)) {
      case (null) { Runtime.trap("Booking does not exist") };
      case (?booking) { booking };
    };
  };
};
