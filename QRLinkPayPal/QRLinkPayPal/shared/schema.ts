import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const qrCodes = pgTable("qr_codes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: varchar("code", { length: 10 }).notNull().unique(),
  originalText: text("original_text").notNull(),
  shortUrl: text("short_url").notNull(),
  qrImagePath: text("qr_image_path"),
  clicks: integer("clicks").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  createdByIp: varchar("created_by_ip", { length: 45 }),
  customDomain: varchar("custom_domain", { length: 255 }),
  expiryDate: timestamp("expiry_date"),
});

export const usageQuotas = pgTable("usage_quotas", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ipAddress: varchar("ip_address", { length: 45 }).notNull(),
  dailyUsage: integer("daily_usage").default(0),
  lastResetDate: timestamp("last_reset_date").defaultNow(),
  isPremium: boolean("is_premium").default(false),
  premiumCredits: integer("premium_credits").default(0),
});

export const paymentRecords = pgTable("payment_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  paypalOrderId: varchar("paypal_order_id", { length: 255 }).notNull(),
  ipAddress: varchar("ip_address", { length: 45 }).notNull(),
  amount: varchar("amount", { length: 20 }).notNull(),
  currency: varchar("currency", { length: 3 }).notNull(),
  status: varchar("status", { length: 50 }).notNull(),
  creditsGranted: integer("credits_granted").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertQRCodeSchema = createInsertSchema(qrCodes).pick({
  originalText: true,
  customDomain: true,
  expiryDate: true,
}).extend({
  originalText: z.string().min(1).max(2000),
  customDomain: z.string().optional(),
  expiryDate: z.string().optional(),
});

export const insertUsageQuotaSchema = createInsertSchema(usageQuotas).omit({
  id: true,
  lastResetDate: true,
});

export const insertPaymentRecordSchema = createInsertSchema(paymentRecords).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type QRCode = typeof qrCodes.$inferSelect;
export type InsertQRCode = z.infer<typeof insertQRCodeSchema>;
export type UsageQuota = typeof usageQuotas.$inferSelect;
export type InsertUsageQuota = z.infer<typeof insertUsageQuotaSchema>;
export type PaymentRecord = typeof paymentRecords.$inferSelect;
export type InsertPaymentRecord = z.infer<typeof insertPaymentRecordSchema>;
