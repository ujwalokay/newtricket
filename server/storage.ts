import { 
  type User, 
  type InsertUser, 
  type Registration, 
  type InsertRegistration,
  type Ticket,
  type InsertTicket 
} from "@shared/schema";
import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserPassword(userId: string, newPassword: string): Promise<void>;
  
  // Registration operations
  createRegistration(registration: InsertRegistration): Promise<Registration>;
  getRegistrationsByUserId(userId: string): Promise<Registration[]>;
  getRegistration(id: string): Promise<Registration | undefined>;
  updateRegistrationPaymentStatus(id: string, status: string): Promise<void>;
  
  // Ticket operations
  createTicket(ticket: InsertTicket): Promise<Ticket>;
  getTicketsByUserId(userId: string): Promise<Ticket[]>;
  getTicketByRegistrationId(registrationId: string): Promise<Ticket | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private registrations: Map<string, Registration>;
  private tickets: Map<string, Ticket>;

  constructor() {
    this.users = new Map();
    this.registrations = new Map();
    this.tickets = new Map();
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const hashedPassword = await bcrypt.hash(insertUser.password, 10);
    const user: User = { 
      ...insertUser, 
      id,
      password: hashedPassword,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async updateUserPassword(userId: string, newPassword: string): Promise<void> {
    const user = this.users.get(userId);
    if (user) {
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      user.password = hashedPassword;
      this.users.set(userId, user);
    }
  }

  // Registration operations
  async createRegistration(insertRegistration: InsertRegistration): Promise<Registration> {
    const id = randomUUID();
    const registration: Registration = {
      ...insertRegistration,
      id,
      dietaryRestrictions: insertRegistration.dietaryRestrictions ?? null,
      paymentStatus: "pending",
      createdAt: new Date()
    };
    this.registrations.set(id, registration);
    return registration;
  }

  async getRegistrationsByUserId(userId: string): Promise<Registration[]> {
    return Array.from(this.registrations.values()).filter(
      (reg) => reg.userId === userId
    );
  }

  async getRegistration(id: string): Promise<Registration | undefined> {
    return this.registrations.get(id);
  }

  async updateRegistrationPaymentStatus(id: string, status: string): Promise<void> {
    const registration = this.registrations.get(id);
    if (registration) {
      registration.paymentStatus = status;
      this.registrations.set(id, registration);
    }
  }

  // Ticket operations
  async createTicket(insertTicket: InsertTicket): Promise<Ticket> {
    const id = randomUUID();
    const ticket: Ticket = {
      ...insertTicket,
      id,
      qrCode: insertTicket.qrCode ?? null,
      issuedAt: new Date()
    };
    this.tickets.set(id, ticket);
    return ticket;
  }

  async getTicketsByUserId(userId: string): Promise<Ticket[]> {
    return Array.from(this.tickets.values()).filter(
      (ticket) => ticket.userId === userId
    );
  }

  async getTicketByRegistrationId(registrationId: string): Promise<Ticket | undefined> {
    return Array.from(this.tickets.values()).find(
      (ticket) => ticket.registrationId === registrationId
    );
  }
}

export const storage = new MemStorage();
