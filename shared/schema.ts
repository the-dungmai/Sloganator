import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const slogans = pgTable("slogans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  businessDescription: text("business_description").notNull(),
  language: varchar("language", { length: 10 }).notNull().default("en"),
  variants: integer("variants").notNull().default(5),
  explainMeaning: varchar("explain_meaning", { length: 10 }).notNull().default("false"),
  tone: varchar("tone", { length: 50 }).notNull().default("formal"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertSloganSchema = createInsertSchema(slogans).pick({
  businessDescription: true,
  language: true,
  variants: true,
  explainMeaning: true,
  tone: true,
});

export const sloganRequestSchema = z.object({
  businessDescription: z.string().min(10).max(2048),
  language: z.string().default("en"),
  variants: z.number().int().min(3).max(10).default(5),
  explainMeaning: z.boolean().default(false),
  tone: z.string().default("formal"),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertSlogan = z.infer<typeof insertSloganSchema>;
export type Slogan = typeof slogans.$inferSelect;
export type SloganRequest = z.infer<typeof sloganRequestSchema>;

export interface GeneratedSlogan {
  text: string;
  explanation?: string;
}

export interface SloganResponse {
  slogans: GeneratedSlogan[];
}
