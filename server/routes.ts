import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { db } from "./db";
import { waitlist, insertWaitlistSchema } from "@shared/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/waitlist", async (req, res) => {
    try {
      const validatedData = insertWaitlistSchema.parse(req.body);
      
      const existing = await db.query.waitlist.findFirst({
        where: eq(waitlist.email, validatedData.email),
      });

      if (existing) {
        return res.status(400).json({ 
          error: "This email is already on the waitlist" 
        });
      }

      const [newEntry] = await db.insert(waitlist).values(validatedData).returning();
      
      res.status(201).json(newEntry);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: error.errors[0].message 
        });
      }
      console.error("Error adding to waitlist:", error);
      res.status(500).json({ 
        error: "Failed to join waitlist. Please try again." 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
