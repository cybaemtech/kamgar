import { type User, type InsertUser, type Service, type Booking, type InsertBooking } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getServices(): Promise<Service[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  getUserBookings(userId: string): Promise<Booking[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private services: Map<string, Service>;
  private bookings: Map<string, Booking>;

  constructor() {
    this.users = new Map();
    this.services = new Map();
    this.bookings = new Map();

    // Seed mock services
    const mockServices: Service[] = [
      { id: "1", name: "Deep Cleaning", category: "Cleaning", price: "49.99", description: "Professional full home cleaning" },
      { id: "2", name: "AC Repair", category: "Electrician", price: "29.99", description: "Fix all AC issues" },
      { id: "3", name: "Salon at Home", category: "Salon", price: "19.99", description: "Haircut and styling" },
      { id: "4", name: "Tap Fix", category: "Plumbing", price: "15.00", description: "Leak repair" },
    ];
    mockServices.forEach(s => this.services.set(s.id, s));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getServices(): Promise<Service[]> {
    return Array.from(this.services.values());
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = { ...insertBooking, id, status: "pending" };
    this.bookings.set(id, booking);
    return booking;
  }

  async getUserBookings(userId: string): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(b => b.userId === userId);
  }
}

export const storage = new MemStorage();
