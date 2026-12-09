import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import express, {type Request, type Response} from 'express';
// @ts-ignore
import {connectDB} from '../backend/config/db.js';
// @ts-ignore
import authRoutes from '../backend/routes/authRoutes.js';
// @ts-ignore
import adminRoutes from '../backend/routes/adminRoutes.js';
// @ts-ignore
import courseRoutes from '../backend/routes/courseRoutes.js';
// @ts-ignore
import programRoutes from '../backend/routes/programRoutes.js';
// @ts-ignore
import galleryRoutes from '../backend/routes/galleryRoutes.js';
// @ts-ignore
import admissionRoutes from '../backend/routes/admissionRoutes.js';
// @ts-ignore
import registrationRoutes from '../backend/routes/registrationRoutes.js';
// @ts-ignore
import {upsertPaidRegistrationFromReceipt} from '../backend/controllers/registrationController.js';
// @ts-ignore
import {protectUser} from '../backend/middleware/authMiddleware.js';
// @ts-ignore
import {errorHandler, notFound} from '../backend/middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const COURSE_FEES: Record<string, {longTerm: number; crash: number; registration: number}> = {
  NEET: {longTerm: 45000, crash: 15000, registration: 2000},
  JEE: {longTerm: 48000, crash: 16000, registration: 2000},
  KCET: {longTerm: 32000, crash: 12000, registration: 2000},
};

function computeAuthoritativeFees(
  course: string,
  program: string,
  paymentType: string,
): {totalCourseFee: number; amountPayable: number} | null {
  const entry = COURSE_FEES[course];
  if (!entry) return null;
  const totalCourseFee = program === 'Crash Course' ? entry.crash : entry.longTerm;
  const amountPayable =
    paymentType === 'Seat Registration' ? entry.registration : totalCourseFee;
  return {totalCourseFee, amountPayable};
}

function generateAdmissionId(): string {
  const rand = crypto.randomInt(1000, 9999);
  return `VA-2026-${rand}`;
}

async function startServer() {
  const app = express();
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', req.headers.origin || '*');
    res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type,Authorization');
    res.header('Access-Control-Allow-Credentials', 'true');
    if (req.method === 'OPTIONS') {
      res.sendStatus(204);
      return;
    }
    next();
  });
  app.use(express.json({limit: '20mb'}));
  app.use(express.urlencoded({extended: true, limit: '20mb'}));

  // Initialize MongoDB connection
  connectDB();

  // Mount Vision Academy Backend APIs
  app.use('/api/auth', authRoutes);
  app.use('/api/admin', adminRoutes);
  app.use('/api/courses', courseRoutes);
  app.use('/api/programs', programRoutes);
  app.use('/api/gallery', galleryRoutes);
  app.use('/api/admission', admissionRoutes);
  app.use('/api/registrations', registrationRoutes);

  // Cashfree Gateway availability check (never exposes secrets)
  app.get('/api/payments/config', (_req: Request, res: Response) => {
    const cashfreeConfigured = Boolean(
      process.env.CASHFREE_APP_ID && process.env.CASHFREE_SECRET_KEY,
    );
    res.json({
      gateway: 'cashfree',
      cashfreeConfigured,
    });
  });

  // Cashfree: Create Order (PG API v2023-08-01)
  app.post('/api/payments/cashfree/create-order', protectUser, async (req: Request, res: Response) => {
    try {
      const {studentName, parentName, parentPhone, email, course, program, paymentType} =
        req.body ?? {};
      const fees = computeAuthoritativeFees(course, program, paymentType);
      if (!fees || !studentName || !parentPhone || !email) {
        res.status(400).json({error: 'Missing or invalid student admission details.'});
        return;
      }

      const orderId = `VA_CF_${Date.now()}_${crypto.randomInt(100, 999)}`;
      const appId = process.env.CASHFREE_APP_ID;
      const secretKey = process.env.CASHFREE_SECRET_KEY;
      const cfEnv = process.env.CASHFREE_ENV === 'production' ? 'production' : 'sandbox';
      const programSlug = program === 'Crash Course' ? 'CRASH' : 'LONGTERM';
      const planSlug = paymentType === 'Seat Registration' ? 'REG' : 'FULL';
      const productId = `VA-${course}-${programSlug}-${planSlug}`;
      const productName = `${course} ${program} Coaching (${paymentType})`;

      if (appId && secretKey) {
        const baseUrl =
          cfEnv === 'production'
            ? 'https://api.cashfree.com/pg/orders'
            : 'https://sandbox.cashfree.com/pg/orders';

        const cleanPhone = String(parentPhone).replace(/\D/g, '').slice(-10);
        const cfRes = await fetch(baseUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-version': '2023-08-01',
            'x-client-id': appId,
            'x-client-secret': secretKey,
          },
          body: JSON.stringify({
            order_id: orderId,
            order_amount: fees.amountPayable,
            order_currency: 'INR',
            customer_details: {
              customer_id: `cust_${cleanPhone || Date.now()}`,
              customer_name: String(studentName),
              customer_email: String(email),
              customer_phone: cleanPhone || '8792418789',
            },
            order_note: `[${productId}] ${productName} - Parent: ${parentName || ''}`,
            order_tags: {
              product_id: productId,
              product_name: productName,
              course: String(course),
              program: String(program),
              payment_type: String(paymentType),
              student_name: String(studentName),
            },
            cart_details: {
              cart_items: [
                {
                  item_id: productId,
                  item_name: productName,
                  item_description: `Vision Academy ${course} ${program} admission fee`,
                  item_original_unit_price: fees.totalCourseFee,
                  item_discounted_unit_price: fees.amountPayable,
                  item_quantity: 1,
                  item_currency: 'INR',
                },
              ],
            },
          }),
        });

        const data = (await cfRes.json()) as {
          order_id?: string;
          payment_session_id?: string;
          message?: string;
        };

        if (!cfRes.ok || !data.payment_session_id) {
          res.status(502).json({
            error: data.message || 'Failed to create Cashfree order.',
          });
          return;
        }

        res.json({
          mode: 'live',
          gateway: 'cashfree',
          orderId: data.order_id || orderId,
          paymentSessionId: data.payment_session_id,
          environment: cfEnv,
          amountINR: fees.amountPayable,
          totalCourseFee: fees.totalCourseFee,
          currency: 'INR',
        });
        return;
      }

      // Sandbox Checkout Mode when keys are not yet configured in environment
      res.json({
        mode: 'sandbox',
        gateway: 'cashfree',
        orderId,
        paymentSessionId: `session_va_cf_${crypto.randomBytes(8).toString('hex')}`,
        environment: 'sandbox',
        amountINR: fees.amountPayable,
        totalCourseFee: fees.totalCourseFee,
        currency: 'INR',
      });
    } catch (err) {
      console.error('Cashfree create-order error:', err);
      res.status(500).json({error: 'Unable to initiate Cashfree payment.'});
    }
  });

  // Cashfree: Verify Order Status
  app.post('/api/payments/cashfree/verify', protectUser, async (req: Request, res: Response) => {
    try {
      const {mode, orderId, studentDetails, paymentMethod, registrationId} = req.body ?? {};
      const fees = computeAuthoritativeFees(
        studentDetails?.course,
        studentDetails?.program,
        studentDetails?.paymentType,
      );
      if (!fees || !orderId) {
        res.status(400).json({error: 'Invalid Cashfree verification payload.'});
        return;
      }

      const appId = process.env.CASHFREE_APP_ID?.trim();
      const secretKey = process.env.CASHFREE_SECRET_KEY?.trim();
      const cfEnv = process.env.CASHFREE_ENV === 'production' ? 'production' : 'sandbox';
      const allowSandbox =
        process.env.NODE_ENV !== 'production' || process.env.CASHFREE_ALLOW_SANDBOX === 'true';
      let transactionId = `cf_pay_${crypto.randomBytes(6).toString('hex')}`;
      let paymentMode: 'live' | 'sandbox' = 'sandbox';

      if (appId && secretKey) {
        paymentMode = 'live';
        const baseUrl =
          cfEnv === 'production'
            ? `https://api.cashfree.com/pg/orders/${encodeURIComponent(orderId)}`
            : `https://sandbox.cashfree.com/pg/orders/${encodeURIComponent(orderId)}`;

        const verifyRes = await fetch(baseUrl, {
          headers: {
            'x-api-version': '2023-08-01',
            'x-client-id': appId,
            'x-client-secret': secretKey,
          },
        });
        const orderData = (await verifyRes.json()) as {
          order_status?: string;
          order_amount?: number | string;
          cf_order_id?: string | number;
          message?: string;
        };

        if (!verifyRes.ok) {
          res.status(502).json({
            error:
              orderData.message ||
              'Cashfree verification request failed. Ensure Payment Gateway is activated and keys match CASHFREE_ENV.',
          });
          return;
        }

        if (orderData.order_status !== 'PAID') {
          res.status(400).json({
            error: `Cashfree order status is ${orderData.order_status || 'incomplete'}. Payment not verified.`,
          });
          return;
        }

        if (
          orderData.order_amount !== undefined &&
          Number(orderData.order_amount) < fees.amountPayable
        ) {
          res.status(400).json({
            error: 'Verified Cashfree amount does not match the required fee.',
          });
          return;
        }

        if (orderData.cf_order_id) {
          transactionId = String(orderData.cf_order_id);
        }
      } else if (!allowSandbox) {
        res.status(503).json({
          error:
            'Cashfree payment gateway is not activated yet. Complete Cashfree onboarding or set CASHFREE_ALLOW_SANDBOX=true for testing.',
        });
        return;
      }

      const receipt = {
        admissionId: generateAdmissionId(),
        orderId: String(orderId),
        transactionId,
        gateway: 'cashfree',
        paymentMode,
        studentName: String(studentDetails.studentName),
        parentName: String(studentDetails.parentName),
        parentPhone: String(studentDetails.parentPhone),
        email: String(studentDetails.email),
        currentClass: String(studentDetails.currentClass),
        course: studentDetails.course,
        program: studentDetails.program,
        paymentType: studentDetails.paymentType,
        paymentMethod: paymentMethod || 'UPI',
        amountPaid: fees.amountPayable,
        totalCourseFee: fees.totalCourseFee,
        paidAt: new Date().toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
      };

      try {
        await upsertPaidRegistrationFromReceipt({registrationId, receipt});
      } catch (persistErr) {
        console.warn('Could not persist paid registration:', persistErr);
      }

      res.json({
        verified: true,
        receipt,
      });
    } catch (err) {
      console.error('Cashfree verify error:', err);
      res.status(500).json({error: 'Unable to verify Cashfree payment.'});
    }
  });

  // Handle unmatched /api routes directly so they do not fall through to Vite proxy or SPA HTML
  app.use('/api', notFound);
  app.use('/api', errorHandler);

  let viteInstance: {close: () => Promise<void>} | null = null;

  if (process.env.NODE_ENV !== 'production') {
    const {createServer} = await import('vite');
    const vite = await createServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    viteInstance = vite;
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Vision Academy server running on http://0.0.0.0:${PORT}`);
  });

  const shutdown = async () => {
    server.close();
    if (viteInstance) {
      await viteInstance.close().catch(() => {});
    }
    process.exit(0);
  };

  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}

startServer();
