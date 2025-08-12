import { type User, type InsertUser, type QRCode, type InsertQRCode, type UsageQuota, type PaymentRecord, type InsertPaymentRecord } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // QR Code methods
  createQRCode(qrCode: Omit<QRCode, 'id' | 'createdAt'>): Promise<QRCode>;
  getQRCodeByCode(code: string): Promise<QRCode | undefined>;
  updateQRCodeClicks(code: string): Promise<void>;
  getQRCodesByIP(ipAddress: string): Promise<QRCode[]>;
  
  // Usage quota methods
  getUsageQuota(ipAddress: string): Promise<UsageQuota | undefined>;
  createUsageQuota(quota: Omit<UsageQuota, 'id' | 'lastResetDate'>): Promise<UsageQuota>;
  updateUsageQuota(ipAddress: string, updates: Partial<UsageQuota>): Promise<void>;
  incrementDailyUsage(ipAddress: string): Promise<void>;
  resetDailyUsage(ipAddress: string): Promise<void>;
  
  // Payment methods
  createPaymentRecord(payment: Omit<PaymentRecord, 'id' | 'createdAt'>): Promise<PaymentRecord>;
  getPaymentByOrderId(paypalOrderId: string): Promise<PaymentRecord | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private qrCodes: Map<string, QRCode>;
  private usageQuotas: Map<string, UsageQuota>;
  private paymentRecords: Map<string, PaymentRecord>;

  constructor() {
    this.users = new Map();
    this.qrCodes = new Map();
    this.usageQuotas = new Map();
    this.paymentRecords = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createQRCode(qrData: Omit<QRCode, 'id' | 'createdAt'>): Promise<QRCode> {
    const id = randomUUID();
    const qrCode: QRCode = { 
      ...qrData, 
      id, 
      createdAt: new Date() 
    };
    this.qrCodes.set(qrCode.code, qrCode);
    return qrCode;
  }

  async getQRCodeByCode(code: string): Promise<QRCode | undefined> {
    return this.qrCodes.get(code);
  }

  async updateQRCodeClicks(code: string): Promise<void> {
    const qrCode = this.qrCodes.get(code);
    if (qrCode) {
      qrCode.clicks = (qrCode.clicks || 0) + 1;
      this.qrCodes.set(code, qrCode);
    }
  }

  async getQRCodesByIP(ipAddress: string): Promise<QRCode[]> {
    return Array.from(this.qrCodes.values())
      .filter(qr => qr.createdByIp === ipAddress)
      .sort((a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0));
  }

  async getUsageQuota(ipAddress: string): Promise<UsageQuota | undefined> {
    return this.usageQuotas.get(ipAddress);
  }

  async createUsageQuota(quotaData: Omit<UsageQuota, 'id' | 'lastResetDate'>): Promise<UsageQuota> {
    const id = randomUUID();
    const quota: UsageQuota = { 
      ...quotaData, 
      id, 
      lastResetDate: new Date() 
    };
    this.usageQuotas.set(quota.ipAddress, quota);
    return quota;
  }

  async updateUsageQuota(ipAddress: string, updates: Partial<UsageQuota>): Promise<void> {
    const quota = this.usageQuotas.get(ipAddress);
    if (quota) {
      Object.assign(quota, updates);
      this.usageQuotas.set(ipAddress, quota);
    }
  }

  async incrementDailyUsage(ipAddress: string): Promise<void> {
    let quota = await this.getUsageQuota(ipAddress);
    if (!quota) {
      quota = await this.createUsageQuota({
        ipAddress,
        dailyUsage: 1,
        isPremium: false,
        premiumCredits: 0,
      });
    } else {
      // Reset daily usage if it's a new day
      const today = new Date();
      const lastReset = quota.lastResetDate || new Date();
      if (today.toDateString() !== lastReset.toDateString()) {
        await this.resetDailyUsage(ipAddress);
        quota = await this.getUsageQuota(ipAddress);
      }
      if (quota) {
        quota.dailyUsage = (quota.dailyUsage || 0) + 1;
        this.usageQuotas.set(ipAddress, quota);
      }
    }
  }

  async resetDailyUsage(ipAddress: string): Promise<void> {
    const quota = this.usageQuotas.get(ipAddress);
    if (quota) {
      quota.dailyUsage = 0;
      quota.lastResetDate = new Date();
      this.usageQuotas.set(ipAddress, quota);
    }
  }

  async createPaymentRecord(paymentData: Omit<PaymentRecord, 'id' | 'createdAt'>): Promise<PaymentRecord> {
    const id = randomUUID();
    const payment: PaymentRecord = { 
      ...paymentData, 
      id, 
      createdAt: new Date() 
    };
    this.paymentRecords.set(payment.paypalOrderId, payment);
    return payment;
  }

  async getPaymentByOrderId(paypalOrderId: string): Promise<PaymentRecord | undefined> {
    return this.paymentRecords.get(paypalOrderId);
  }
}

export const storage = new MemStorage();
