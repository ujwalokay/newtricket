import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcryptjs";
import session from "express-session";
import { insertUserSchema, insertRegistrationSchema, insertTicketSchema } from "@shared/schema";

declare module 'express-session' {
  interface SessionData {
    userId: string;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Session middleware
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "tech-fresh-secret-key",
      resave: false,
      saveUninitialized: false,
      cookie: {
        maxAge: 1000 * 60 * 60 * 24 * 7, // 1 week
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
      },
    })
  );

  // Auth routes
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      const user = await storage.createUser(validatedData);
      req.session.userId = user.id;
      
      res.json({ 
        id: user.id, 
        email: user.email, 
        fullName: user.fullName 
      });
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Signup failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      req.session.userId = user.id;
      
      res.json({ 
        id: user.id, 
        email: user.email, 
        fullName: user.fullName 
      });
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Login failed" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Logout failed" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/me", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const user = await storage.getUser(req.session.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ 
      id: user.id, 
      email: user.email, 
      fullName: user.fullName 
    });
  });

  // Registration routes
  app.post("/api/registrations", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const validatedData = insertRegistrationSchema.parse({
        ...req.body,
        userId: req.session.userId,
      });

      const registration = await storage.createRegistration(validatedData);
      res.json(registration);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Registration failed" });
    }
  });

  app.get("/api/registrations", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const registrations = await storage.getRegistrationsByUserId(req.session.userId);
      res.json(registrations);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch registrations" });
    }
  });

  app.get("/api/registrations/:id", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const registration = await storage.getRegistration(req.params.id);
      if (!registration) {
        return res.status(404).json({ message: "Registration not found" });
      }

      if (registration.userId !== req.session.userId) {
        return res.status(403).json({ message: "Access denied" });
      }

      res.json(registration);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch registration" });
    }
  });

  // Payment route
  app.post("/api/registrations/:id/payment", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const registration = await storage.getRegistration(req.params.id);
      if (!registration) {
        return res.status(404).json({ message: "Registration not found" });
      }

      if (registration.userId !== req.session.userId) {
        return res.status(403).json({ message: "Access denied" });
      }

      // Manual payment confirmation (in real app, integrate with Stripe/PayPal)
      await storage.updateRegistrationPaymentStatus(req.params.id, "completed");

      // Generate ticket after payment
      const ticketNumber = `TF2025-${Math.random().toString(36).substr(2, 8).toUpperCase()}`;
      const ticket = await storage.createTicket({
        registrationId: registration.id,
        userId: req.session.userId,
        ticketNumber,
        eventName: "Tech Fresh 2025",
        eventDate: "March 15-17, 2025 • 9:00 AM - 6:00 PM PST",
        eventLocation: "Silicon Valley Convention Center, CA",
        qrCode: null, // Can generate QR code here if needed
      });

      res.json({ ticket, message: "Payment successful" });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Payment processing failed" });
    }
  });

  // Ticket routes
  app.get("/api/tickets", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const tickets = await storage.getTicketsByUserId(req.session.userId);
      res.json(tickets);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch tickets" });
    }
  });

  app.get("/api/tickets/:registrationId", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const ticket = await storage.getTicketByRegistrationId(req.params.registrationId);
      if (!ticket) {
        return res.status(404).json({ message: "Ticket not found" });
      }

      if (ticket.userId !== req.session.userId) {
        return res.status(403).json({ message: "Access denied" });
      }

      res.json(ticket);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch ticket" });
    }
  });

  // Update password route
  app.post("/api/auth/change-password", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const { currentPassword, newPassword } = req.body;
      
      const user = await storage.getUser(req.session.userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const isValidPassword = await bcrypt.compare(currentPassword, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Current password is incorrect" });
      }

      await storage.updateUserPassword(req.session.userId, newPassword);
      
      res.json({ message: "Password updated successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Password update failed" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
