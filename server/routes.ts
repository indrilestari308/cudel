import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.loveNotes.list.path, async (_req, res) => {
    try {
      const notes = await storage.getLoveNotes();
      res.json(notes);
    } catch (error) {
      console.error("Error fetching notes:", error);
      res.status(500).json({ message: "Failed to fetch love notes" });
    }
  });

  app.post(api.loveNotes.create.path, async (req, res) => {
    try {
      const input = api.loveNotes.create.input.parse(req.body);
      const note = await storage.createLoveNote(input);
      res.status(201).json(note);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("Error creating note:", err);
      res.status(500).json({ message: "Failed to create love note" });
    }
  });

  // Seed initial data
  try {
    const existingNotes = await storage.getLoveNotes();
    if (existingNotes.length === 0) {
      await storage.createLoveNote({ message: "Aku sayang banget sama kamu! ❤️" });
      await storage.createLoveNote({ message: "Terima kasih sudah selalu ada buat aku ya." });
      await storage.createLoveNote({ message: "Setiap hari bersamamu adalah hari terbaik buatku 💕" });
    }
  } catch (error) {
    console.error("Error seeding database:", error);
  }

  return httpServer;
}
