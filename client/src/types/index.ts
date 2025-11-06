export interface User {
  id: string;
  email: string;
  fullName: string;
  createdAt: string;
}

export interface Registration {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  attendeeType: string;
  dietaryRestrictions: string | null;
  paymentStatus: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  registrationId: string;
  userId: string;
  ticketNumber: string;
  eventName: string;
  eventDate: string;
  eventLocation: string;
  qrCode: string | null;
  issuedAt: string;
}
