import { db } from "./db";
import { loveNotes, type LoveNote, type InsertLoveNote } from "@shared/schema";
import { desc } from "drizzle-orm";

export interface IStorage {
  getLoveNotes(): Promise<LoveNote[]>;
  createLoveNote(note: InsertLoveNote): Promise<LoveNote>;
}

export class DatabaseStorage implements IStorage {
  async getLoveNotes(): Promise<LoveNote[]> {
    return await db.select().from(loveNotes).orderBy(desc(loveNotes.createdAt));
  }

  async createLoveNote(insertNote: InsertLoveNote): Promise<LoveNote> {
    const [note] = await db.insert(loveNotes).values(insertNote).returning();
    return note;
  }
}

export const storage = new DatabaseStorage();
