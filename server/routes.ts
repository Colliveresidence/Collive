import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertPropertySchema,
  insertBookingSchema,
  insertReviewSchema,
} from "@shared/schema";
import { isAuthenticated } from "./replit_integrations/auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express,
): Promise<Server> {
  // Properties
  app.get("/api/properties", async (req, res) => {
    const { city, search } = req.query;
    const properties = await storage.getProperties({
      city: city as string,
      search: search as string,
    });
    res.json(properties);
  });

  app.get("/api/properties/:id", async (req, res) => {
    const property = await storage.getProperty(req.params.id);
    if (!property)
      return res.status(404).json({ message: "Property not found" });
    res.json(property);
  });

  app.post("/api/properties", async (req, res) => {
    const parsed = insertPropertySchema.safeParse(req.body);
    if (!parsed.success)
      return res.status(400).json({
        message: "Invalid property data",
        errors: parsed.error.flatten(),
      });
    const property = await storage.createProperty(parsed.data);
    res.status(201).json(property);
  });

  // Bookings
  app.get("/api/bookings", async (_req, res) => {
    const bookings = await storage.getBookings();
    res.json(bookings);
  });

  app.post("/api/bookings", async (req, res) => {
    const parsed = insertBookingSchema.safeParse(req.body);
    if (!parsed.success)
      return res.status(400).json({
        message: "Invalid booking data",
        errors: parsed.error.flatten(),
      });
    const booking = await storage.createBooking(parsed.data);
    res.status(201).json(booking);
  });

  app.patch("/api/bookings/:id/status", async (req, res) => {
    const { status } = req.body;
    if (!["pending", "confirmed", "cancelled"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    const booking = await storage.updateBookingStatus(req.params.id, status);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json(booking);
  });

  // Reviews
  app.get("/api/properties/:id/reviews", async (req, res) => {
    const reviews = await storage.getReviewsByProperty(req.params.id);
    res.json(reviews);
  });

  app.post("/api/reviews", async (req, res) => {
    const parsed = insertReviewSchema.safeParse(req.body);
    if (!parsed.success)
      return res.status(400).json({
        message: "Invalid review data",
        errors: parsed.error.flatten(),
      });
    const review = await storage.createReview(parsed.data);
    res.status(201).json(review);
  });

  // Admin stats
  app.get("/api/admin/stats", async (_req, res) => {
    const stats = await storage.getStats();
    res.json(stats);
  });

  // Users
  app.get("/api/users", async (_req, res) => {
    const users = await storage.getAllUsers();
    res.json(users);
  });

  // Update user profile
  app.patch("/api/auth/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { firstName, lastName } = req.body;
      const updated = await storage.updateUserProfile(userId, {
        firstName,
        lastName,
      });
      if (!updated) return res.status(404).json({ message: "User not found" });
      res.json(updated);
    } catch (err: any) {
      res
        .status(500)
        .json({ message: err.message || "Failed to update profile" });
    }
  });

  // Get bookings for current user
  app.get("/api/my/bookings", isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const bookings = await storage.getBookingsByUser(userId);
    res.json(bookings);
  });

  app.post("/api/student-lead", async (req, res) => {
    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbyrzQcs6JCJqo_I_Gb5BrPM8tvf0ksZbV2w3NJtYxJsxAUE6Ffbw1XtAcZN4rLvFzCg/exec",
        {
          method: "POST",
          body: JSON.stringify(req.body),
        },
      );

      res.json({ success: true });
    } catch (error) {
      console.error("Lead capture error:", error);

      res.status(500).json({ error: "Failed to save lead" });
    }
  });

  return httpServer;
}
