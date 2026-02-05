import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const resumeMessages = pgTable("resume_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  message: text("message").notNull(),
});

export const insertResumeMessageSchema = createInsertSchema(resumeMessages).omit({
  id: true,
});

export type InsertResumeMessage = z.infer<typeof insertResumeMessageSchema>;
export type ResumeMessage = typeof resumeMessages.$inferSelect;

export type CreateResumeMessageRequest = InsertResumeMessage;
export type ResumeMessageResponse = ResumeMessage;