import {
  type User,
  type Property,
  type InsertProperty,
  type Booking,
  type InsertBooking,
  type Review,
  type InsertReview,
  users,
  properties,
  bookings,
  reviews,
} from "@shared/schema";
import { db } from "./db";
import { eq, ilike, or, desc, sql } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  updateUserProfile(
    id: string,
    data: { firstName?: string; lastName?: string },
  ): Promise<User | undefined>;

  getProperties(filters?: {
    city?: string;
    search?: string;
  }): Promise<Property[]>;
  getProperty(id: string): Promise<Property | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  getPropertiesByOwner(ownerId: string): Promise<Property[]>;

  getBookings(): Promise<Booking[]>;
  getBookingsByUser(userId: string): Promise<Booking[]>;
  getBookingsByProperty(propertyId: string): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingStatus(id: string, status: string): Promise<Booking | undefined>;

  getReviewsByProperty(propertyId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;

  getStats(): Promise<{
    users: number;
    properties: number;
    bookings: number;
    revenue: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return db.select().from(users);
  }

  async updateUserProfile(
    id: string,
    data: { firstName?: string; lastName?: string },
  ): Promise<User | undefined> {
    const [updated] = await db
      .update(users)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id))
      .returning();
    return updated;
  }

  async getProperties(filters?: {
    city?: string;
    search?: string;
  }): Promise<Property[]> {
    await db.delete(properties);
    let query = db.select().from(properties);

    if (filters?.city) {
      query = query.where(ilike(properties.city, `%${filters.city}%`)) as any;
    } else if (filters?.search) {
      query = query.where(
        or(
          ilike(properties.city, `%${filters.search}%`),
          ilike(properties.title, `%${filters.search}%`),
          ilike(properties.country, `%${filters.search}%`),
          ilike(properties.university!, `%${filters.search}%`),
        ),
      ) as any;
    }

    return (query as any).orderBy(desc(properties.createdAt));
  }

  async getProperty(id: string): Promise<Property | undefined> {
    const [property] = await db
      .select()
      .from(properties)
      .where(eq(properties.id, id));
    return property;
  }

  async createProperty(property: InsertProperty): Promise<Property> {
    const [created] = await db.insert(properties).values(property).returning();
    return created;
  }

  async getPropertiesByOwner(ownerId: string): Promise<Property[]> {
    return db.select().from(properties).where(eq(properties.ownerId, ownerId));
  }

  async getBookings(): Promise<Booking[]> {
    return db.select().from(bookings).orderBy(desc(bookings.createdAt));
  }

  async getBookingsByUser(userId: string): Promise<Booking[]> {
    return db.select().from(bookings).where(eq(bookings.userId, userId));
  }

  async getBookingsByProperty(propertyId: string): Promise<Booking[]> {
    return db
      .select()
      .from(bookings)
      .where(eq(bookings.propertyId, propertyId));
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const [created] = await db.insert(bookings).values(booking).returning();
    return created;
  }

  async updateBookingStatus(
    id: string,
    status: string,
  ): Promise<Booking | undefined> {
    const [updated] = await db
      .update(bookings)
      .set({ status })
      .where(eq(bookings.id, id))
      .returning();
    return updated;
  }

  async getReviewsByProperty(propertyId: string): Promise<Review[]> {
    return db
      .select()
      .from(reviews)
      .where(eq(reviews.propertyId, propertyId))
      .orderBy(desc(reviews.createdAt));
  }

  async createReview(review: InsertReview): Promise<Review> {
    const [created] = await db.insert(reviews).values(review).returning();
    return created;
  }

  async getStats(): Promise<{
    users: number;
    properties: number;
    bookings: number;
    revenue: number;
  }> {
    const [userCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(users);
    const [propCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(properties);
    const [bookingCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(bookings);
    return {
      users: Number(userCount.count),
      properties: Number(propCount.count),
      bookings: Number(bookingCount.count),
      revenue: 0,
    };
  }
}

export const storage = new DatabaseStorage();
