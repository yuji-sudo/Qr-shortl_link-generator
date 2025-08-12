import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQRCodeSchema } from "@shared/schema";
import QRCode from "qrcode";
import rateLimit from "express-rate-limit";
import { randomBytes } from "crypto";
import { createPaypalOrder, capturePaypalOrder, loadPaypalDefault, createSubscription } from "./paypal";
import { sendSupportEmail, sendContactEmail } from "./email";

// Rate limiting middleware
const createQRLimit = rateLimit({
  windowMs: 24 * 60 * 60 * 1000, // 24 hours
  max: 100, // max 100 requests per day
  message: { error: "Too many requests, please try again later" },
  standardHeaders: true,
  legacyHeaders: false,
});

const generalLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // max 100 requests per 15 minutes
  standardHeaders: true,
  legacyHeaders: false,
});

function generateShortCode(): string {
  return randomBytes(4).toString('hex');
}

function getClientIP(req: any): string {
  return req.headers['x-forwarded-for']?.split(',')[0]?.trim() || 
         req.connection?.remoteAddress || 
         req.socket?.remoteAddress ||
         '127.0.0.1';
}

// Simple in-memory store for QR images (in production, use file system or cloud storage)
const qrImageStore = new Map<string, Buffer>();

export async function registerRoutes(app: Express): Promise<Server> {
  // Apply general rate limiting
  app.use('/api', generalLimit);

  // PayPal routes
  app.get("/api/paypal/setup", async (req, res) => {
    await loadPaypalDefault(req, res);
  });

  app.post("/api/paypal/order", async (req, res) => {
    await createPaypalOrder(req, res);
  });

  app.post("/api/paypal/subscription/create", async (req, res) => {
    await createSubscription(req, res);
  });

  // Support and Contact email routes
  app.post("/api/support", async (req, res) => {
    try {
      const { name, email, message } = req.body;
      
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      
      const success = await sendSupportEmail(name, email, message);
      
      if (success) {
        res.json({ success: true, message: "Support message sent successfully" });
      } else {
        res.status(500).json({ error: "Failed to send support message" });
      }
    } catch (error) {
      console.error('Support email error:', error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, message } = req.body;
      
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Missing required fields" });
      }
      
      const success = await sendContactEmail(name, email, message);
      
      if (success) {
        res.json({ success: true, message: "Contact message sent successfully" });
      } else {
        res.status(500).json({ error: "Failed to send contact message" });
      }
    } catch (error) {
      console.error('Contact email error:', error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/paypal/order/:orderID/capture", async (req, res) => {
    const { orderID } = req.params;
    const clientIP = getClientIP(req);
    
    try {
      // Capture the PayPal order
      await capturePaypalOrder(req, res);
      
      // If capture was successful, grant credits
      if (res.statusCode === 200 || res.statusCode === 201) {
        const { amount, currency, plan } = req.body;
        
        let creditsToGrant = 0;
        if (plan === 'basic') creditsToGrant = 100;
        else if (plan === 'pro') creditsToGrant = 500;
        else if (plan === 'enterprise') creditsToGrant = 999999; // "unlimited"
        
        // Update user quota
        let quota = await storage.getUsageQuota(clientIP);
        if (!quota) {
          quota = await storage.createUsageQuota({
            ipAddress: clientIP,
            dailyUsage: 0,
            isPremium: true,
            premiumCredits: creditsToGrant,
          });
        } else {
          await storage.updateUsageQuota(clientIP, {
            isPremium: true,
            premiumCredits: (quota.premiumCredits || 0) + creditsToGrant,
          });
        }
        
        // Record the payment
        await storage.createPaymentRecord({
          paypalOrderId: orderID,
          ipAddress: clientIP,
          amount: amount || "0",
          currency: currency || "USD",
          status: "completed",
          creditsGranted: creditsToGrant,
        });
      }
    } catch (error) {
      console.error('Error processing PayPal capture:', error);
      if (!res.headersSent) {
        res.status(500).json({ error: "Payment processing failed" });
      }
    }
  });

  // Create QR Code and short link
  app.post('/api/create', createQRLimit, async (req, res) => {
    try {
      const clientIP = getClientIP(req);
      
      // Check quota
      let quota = await storage.getUsageQuota(clientIP);
      if (!quota) {
        quota = await storage.createUsageQuota({
          ipAddress: clientIP,
          dailyUsage: 0,
          isPremium: false,
          premiumCredits: 0,
        });
      }
      
      // Reset daily usage if new day
      const today = new Date();
      const lastReset = quota.lastResetDate || new Date();
      if (today.toDateString() !== lastReset.toDateString()) {
        await storage.resetDailyUsage(clientIP);
        quota = await storage.getUsageQuota(clientIP);
      }
      
      // Check if user has exceeded quota
      const dailyLimit = quota?.isPremium ? (quota.premiumCredits || 0) : 5;
      if ((quota?.dailyUsage || 0) >= dailyLimit) {
        return res.status(429).json({ 
          error: "Quota exceeded", 
          remainingQuota: 0,
          isQuotaExceeded: true 
        });
      }
      
      // Validate input
      const validation = insertQRCodeSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ error: "Invalid input data" });
      }
      
      const { originalText, customDomain, expiryDate } = validation.data;
      
      // Validate text length
      if (!originalText || originalText.length > 2000) {
        return res.status(400).json({ error: "Text must be between 1 and 2000 characters" });
      }
      
      // Generate unique short code
      let shortCode: string;
      let attempts = 0;
      do {
        shortCode = generateShortCode();
        attempts++;
      } while (await storage.getQRCodeByCode(shortCode) && attempts < 10);
      
      if (attempts >= 10) {
        return res.status(500).json({ error: "Could not generate unique short code" });
      }
      
      // Generate QR code image
      const qrImageBuffer = await QRCode.toBuffer(originalText, {
        type: 'png',
        margin: 1,
        color: {
          dark: '#1976D2',
          light: '#FFFFFF'
        },
        width: 256
      });
      
      const baseUrl = process.env.REPLIT_DOMAINS ? 
        `https://${process.env.REPLIT_DOMAINS.split(',')[0]}` :
        process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
      
      const shortUrl = customDomain ? 
        `https://${customDomain}/r/${shortCode}` : 
        `${baseUrl}/r/${shortCode}`;
      
      // Save QR code data
      const qrRecord = await storage.createQRCode({
        code: shortCode,
        originalText,
        shortUrl,
        qrImagePath: null, // We'll store the buffer in memory for this demo
        clicks: 0,
        createdByIp: clientIP,
        customDomain: customDomain || null,
        expiryDate: expiryDate ? new Date(expiryDate) : null,
      });
      
      // Store QR image buffer in a simple in-memory map for demo
      qrImageStore.set(shortCode, qrImageBuffer);
      
      // Increment usage
      await storage.incrementDailyUsage(clientIP);
      quota = await storage.getUsageQuota(clientIP);
      
      res.json({
        success: true,
        shortUrl,
        qrImageUrl: `${baseUrl}/api/qr/${shortCode}`,
        code: shortCode,
        clicks: 0,
        createdAt: qrRecord.createdAt,
        remainingQuota: Math.max(0, dailyLimit - (quota?.dailyUsage || 0)),
      });
      
    } catch (error) {
      console.error('Error creating QR code:', error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get QR image
  app.get('/api/qr/:code', async (req, res) => {
    try {
      const { code } = req.params;
      const qrBuffer = qrImageStore.get(code);
      
      if (!qrBuffer) {
        return res.status(404).json({ error: "QR code not found" });
      }
      
      res.set({
        'Content-Type': 'image/png',
        'Content-Length': qrBuffer.length,
        'Cache-Control': 'public, max-age=31536000', // 1 year cache
      });
      
      res.send(qrBuffer);
    } catch (error) {
      console.error('Error serving QR image:', error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Redirect short URL
  app.get('/r/:code', async (req, res) => {
    try {
      const { code } = req.params;
      const qrRecord = await storage.getQRCodeByCode(code);
      
      if (!qrRecord) {
        return res.status(404).json({ error: "Short link not found" });
      }
      
      // Check if expired
      if (qrRecord.expiryDate && new Date() > qrRecord.expiryDate) {
        return res.status(410).json({ error: "Short link has expired" });
      }
      
      // Increment click counter
      await storage.updateQRCodeClicks(code);
      
      // Redirect to original URL
      if (qrRecord.originalText.startsWith('http://') || qrRecord.originalText.startsWith('https://')) {
        res.redirect(qrRecord.originalText);
      } else {
        // If not a URL, display the text
        res.send(`
          <html dir="rtl">
            <head><meta charset="UTF-8"><title>QR Content</title></head>
            <body style="font-family: Arial, sans-serif; padding: 20px; text-align: center;">
              <h2>محتوى رمز QR:</h2>
              <p style="background: #f5f5f5; padding: 20px; border-radius: 8px; word-break: break-all;">
                ${qrRecord.originalText}
              </p>
            </body>
          </html>
        `);
      }
    } catch (error) {
      console.error('Error processing redirect:', error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get user quota and recent QR codes
  app.get('/api/dashboard', async (req, res) => {
    try {
      const clientIP = getClientIP(req);
      const quota = await storage.getUsageQuota(clientIP);
      const recentQRs = await storage.getQRCodesByIP(clientIP);
      
      const dailyLimit = quota?.isPremium ? (quota.premiumCredits || 0) : 5;
      const remainingQuota = Math.max(0, dailyLimit - (quota?.dailyUsage || 0));
      
      // Calculate stats
      const totalQRs = recentQRs.length;
      const totalClicks = recentQRs.reduce((sum, qr) => sum + (qr.clicks || 0), 0);
      const todayUsage = quota?.dailyUsage || 0;
      const averageClicks = totalQRs > 0 ? (totalClicks / totalQRs).toFixed(1) : '0';
      
      res.json({
        quota: {
          dailyUsage: quota?.dailyUsage || 0,
          remainingQuota,
          isPremium: quota?.isPremium || false,
          premiumCredits: quota?.premiumCredits || 0,
        },
        stats: {
          totalQRs,
          totalClicks,
          todayUsage,
          averageClicks: parseFloat(averageClicks),
        },
        recentQRs: recentQRs.slice(0, 10), // Last 10 QR codes
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Export CSV
  app.get('/api/export-csv', async (req, res) => {
    try {
      const clientIP = getClientIP(req);
      const qrCodes = await storage.getQRCodesByIP(clientIP);
      
      const csvHeaders = 'Short Code,Original Text,Short URL,Clicks,Created At\n';
      const csvData = qrCodes.map(qr => 
        `"${qr.code}","${qr.originalText}","${qr.shortUrl}","${qr.clicks || 0}","${qr.createdAt?.toISOString() || ''}"`
      ).join('\n');
      
      res.set({
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="qr-codes.csv"',
      });
      
      res.send(csvHeaders + csvData);
    } catch (error) {
      console.error('Error exporting CSV:', error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
