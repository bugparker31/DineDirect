import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const restaurants = pgTable("restaurants", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  address: text("address").notNull(),
  cuisine: text("cuisine").notNull(),
  priceRange: text("price_range"),
  seatingStyle: text("seating_style").notNull(), // 'hostess' or 'self'
  paymentMethod: text("payment_method").notNull(), // 'table' or 'register'
  bathroomLocation: text("bathroom_location").notNull(), // 'back', 'upstairs', 'downstairs', 'side'
  rating: real("rating").default(0),
  imageUrl: text("image_url"),
  notes: text("notes"),
});

export const insertRestaurantSchema = createInsertSchema(restaurants).omit({
  id: true,
  rating: true,
  imageUrl: true,
});

export type InsertRestaurant = z.infer<typeof insertRestaurantSchema>;
export type Restaurant = typeof restaurants.$inferSelect;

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
